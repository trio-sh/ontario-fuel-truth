-- ============================================================
-- Fix RLS Recursion Bug on messaging tables
--
-- Problem: conversation_participants SELECT policy references
-- itself via a subquery, causing infinite recursion. The
-- conversations and messages tables reference conversation_participants
-- in their policies, cascading the error.
--
-- Solution:
-- 1. Create a SECURITY DEFINER function that bypasses RLS to
--    check if a user is a participant in a conversation.
-- 2. Rewrite all affected policies to use this function instead
--    of direct subqueries on conversation_participants.
-- ============================================================

-- Step 1: Create a security definer function to check participation
-- This function runs with the privileges of the function owner (bypasses RLS)
-- so it won't trigger the recursive policy check.
CREATE OR REPLACE FUNCTION public.is_conversation_participant(p_conversation_id uuid, p_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.conversation_participants
    WHERE conversation_id = p_conversation_id
      AND user_id = p_user_id
  );
$$;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION public.is_conversation_participant(uuid, uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_conversation_participant(uuid, uuid) TO anon;

-- Step 2: Drop the broken policies
DROP POLICY IF EXISTS "Users can view conversation participants" ON public.conversation_participants;
DROP POLICY IF EXISTS "Users can view conversations they're in" ON public.conversations;
DROP POLICY IF EXISTS "Users can view messages in their conversations" ON public.messages;
DROP POLICY IF EXISTS "Users can send messages to their conversations" ON public.messages;

-- Step 3: Recreate the policies using the security definer function

-- conversation_participants: Users can view participants of conversations they belong to
CREATE POLICY "Users can view conversation participants"
  ON public.conversation_participants
  FOR SELECT
  USING (
    public.is_conversation_participant(conversation_id, auth.uid())
  );

-- conversations: Users can view conversations they participate in
CREATE POLICY "Users can view conversations they're in"
  ON public.conversations
  FOR SELECT
  USING (
    public.is_conversation_participant(id, auth.uid())
  );

-- messages: Users can view messages in conversations they participate in
CREATE POLICY "Users can view messages in their conversations"
  ON public.messages
  FOR SELECT
  USING (
    public.is_conversation_participant(conversation_id, auth.uid())
  );

-- messages: Users can send messages to conversations they participate in
CREATE POLICY "Users can send messages to their conversations"
  ON public.messages
  FOR INSERT
  WITH CHECK (
    sender_id = auth.uid()
    AND public.is_conversation_participant(conversation_id, auth.uid())
  );
