import { supabase } from "../lib/supabase";

export async function loginUser(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) throw new Error(error.message);
  if (!data?.user) throw new Error("Login failed");

  return {
    success: true,
    data: {
      user: {
        id: data.user.id,
        email: data.user.email,
      },
    },
  };
}

export async function logoutUser() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
  return { success: true };
}
