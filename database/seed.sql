-- Optional sample data. Run schema.sql first, then this file in the SQL Editor.
-- The fixed ids and "on conflict do nothing" prevent duplicates if it runs twice.

insert into public.tasks (id, title, description, priority, due_date, status)
values
  ('a1f0c3d2-1b4e-4c6a-9d21-3f5b7e8a1001', 'Prepare Web Technologies lab demo',
   'Practise explaining the React, Express and Supabase request flow.', 'High', '2026-12-28', 'Pending'),
  ('a1f0c3d2-1b4e-4c6a-9d21-3f5b7e8a1002', 'Submit database normalization assignment',
   'Convert the library case study to third normal form and upload the PDF.', 'High', '2026-12-18', 'Done'),
  ('a1f0c3d2-1b4e-4c6a-9d21-3f5b7e8a1003', 'Revise operating systems chapter 5',
   'Review CPU scheduling algorithms and solve the practice questions.', 'Medium', '2027-01-04', 'Pending'),
  ('a1f0c3d2-1b4e-4c6a-9d21-3f5b7e8a1004', 'Return library books',
   'Return the two borrowed networking books to the university library.', 'Low', '2027-01-08', 'Pending'),
  ('a1f0c3d2-1b4e-4c6a-9d21-3f5b7e8a1005', 'Finalize software engineering group roles',
   'Agree on responsibilities with the group and share the task list.', 'Medium', '2026-12-21', 'Done')
on conflict (id) do nothing;
