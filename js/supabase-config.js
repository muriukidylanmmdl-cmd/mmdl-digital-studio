// Public browser configuration. The anon key is intended for client-side use.
// Never place a service_role or secret key in this file.
(function () {
  const SUPABASE_URL = "https://khfmuztptfqqbfkcdeld.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtoZm11enRwdGZxcWJma2NkZWxkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1MDI5NjAsImV4cCI6MjExMzA3ODk2MH0.VUxzb7tJrz6fvHrXtTm094mxhMFmtLrPJAAS17I4hF8";
  if (window.supabase && window.supabase.createClient) {
    window.mmdlSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
})();
