CREATE TABLE public.quote_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 full_name text NOT NULL, phone text NOT NULL, email text NOT NULL,
 from_address text NOT NULL, to_address text NOT NULL,
 apartment_type text NOT NULL, living_area integer NOT NULL, floor integer NOT NULL,
 has_elevator boolean NOT NULL, moving_date date NOT NULL,
 services text[] NOT NULL DEFAULT '{}', details text,
 status text NOT NULL DEFAULT 'neu',
 created_at timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.contact_messages (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL, email text NOT NULL, phone text, subject text, message text NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;