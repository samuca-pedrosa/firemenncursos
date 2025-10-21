-- Function to automatically update payment status based on due date
CREATE OR REPLACE FUNCTION update_payment_status()
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  -- Update payments to overdue if past due date and not paid
  UPDATE public.payments
  SET status = 'overdue'
  WHERE due_date < CURRENT_DATE
    AND status = 'pending';
END;
$$;

-- You can call this function manually or set up a cron job
-- For now, admins can run: SELECT update_payment_status();
