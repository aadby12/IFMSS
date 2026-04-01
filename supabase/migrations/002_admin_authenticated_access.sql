-- Allow authenticated dashboard users to read and update submissions.
-- Forms continue to insert via the service role (bypasses RLS).
-- Create at least one user: Supabase Dashboard → Authentication → Users → Add user.

create policy "Authenticated users can read inquiries"
  on public.inquiries
  for select
  to authenticated
  using (true);

create policy "Authenticated users can update inquiries"
  on public.inquiries
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can read quote_requests"
  on public.quote_requests
  for select
  to authenticated
  using (true);

create policy "Authenticated users can update quote_requests"
  on public.quote_requests
  for update
  to authenticated
  using (true)
  with check (true);
