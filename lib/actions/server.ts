"use server";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import OpenAI from "openai";

const client = new OpenAI();
export async function signUpAction(formData: FormData) {
  const supabase = await createClient();
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const full_name = formData.get("full_name") as string;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name,
      },
    },
  });

  if (error) throw new Error(error?.message);

  revalidatePath("/");
  return { success: true };
}

export async function signInAction(formData: FormData) {
  const supabase = await createClient();
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error }: any = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw new Error(error?.message);

  revalidatePath("/");
  return { success: true };
}

export async function signInWithGithubAction() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "github",
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
    },
  });
  if (error) {
    return { error: error.message };
  }
  return { url: data?.url };
}

export async function summarizeTextAction(formData: FormData) {
  try {
    const supabase = await createClient();
    const user_id = await supabase.auth.getUser();

    const content = formData.get("text") as string | null;

    const file = formData.get("file") as File | null;
    if (!file && !content) {
      return { error: "Please provide either file or text!" };
    }

    let fileUrl: string | undefined;
    if (file) {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const { data, error } = await supabase.storage
        .from("uploads")
        .upload(fileName, file, {
          contentType: file.type,
          upsert: true,
        });

      if (error) {
        return { error: error.message };
      }
      const { data: publicUrl } = await supabase.storage
        .from("uploads")
        .getPublicUrl(fileName);
      fileUrl = publicUrl.publicUrl;
    }
    let response;
    console.log(fileUrl);
    if (fileUrl && !content) {
      response = await client.responses.create({
        model: "gpt-5-nano",
        input: [
          {
            role: "user",
            content: [
              {
                type: "input_text",
                text: `You are an AI Summarizer, summarize this text in this file`,
              },
              {
                type: "input_file",
                file_url: fileUrl,
              },
            ],
          },
        ],
      });
    }
    if (content && !fileUrl) {
      response = await client.responses.create({
        model: "gpt-5-nano",
        input: `You are an AI Summarizer, summarize this text concisely and clearly:${content}`,
      });
    }

    const { data, error } = await supabase.from("summaries").insert({
      user_id: user_id.data.user?.id,
      input_text: content,
      file_url: fileUrl,
      summary: response?.output_text,
      source_name: file?.name || null,
      source_preview: content ? content.slice(0, 80) : null,
      source_type: content ? "text" : "file",
    });

    if (error) {
      return { error: error.message };
    }
    console.log(response?.output_text);
    return { summary: response?.output_text };
  } catch (error) {
    console.log(error);
  }
}

export async function summarizeTextForGuest(formData: FormData) {
  try {
    const content = formData.get("text") as string | null;

    let response;

    if (content) {
      response = await client.responses.create({
        model: "gpt-5-nano",
        input: `You are an AI Summarizer, summarize this text concisely and clearly:${content}`,
      });
    }

    console.log(response?.output_text);
    return { summary: response?.output_text };
  } catch (error) {
    console.log(error);
  }
}

export async function getLatestSummary() {
  const supabase = await createClient();
  const { data: user, error: userError } = await supabase.auth.getUser();

  const { data: latestSummary, error: latestSummaryError } = await supabase
    .from("summaries")
    .select("*")
    .eq("user_id", user.user?.id)
    .order("created_at", { ascending: false })
    .limit(1);
  if (latestSummaryError) {
    return { error: latestSummaryError.message };
  }
  return { latestSummary };
}

export async function getSummaries() {
  const supabase = await createClient();
  const user = await supabase.auth.getUser();
  const { data, error } = await supabase
    .from("summaries")
    .select("*")
    .eq("user_id", user?.data?.user?.id)
    .order("created_at", { ascending: false });

  if (error) {
    return { error: error.message };
  }

  return data;
}

export async function deleteSummary(id: number) {
  const supabase = await createClient();

  const { data, error }: any = await supabase
    .from("summaries")
    .select("file_url")
    .eq("id", id);
  if (error)
    return {
      error: error.message,
    };
  console.log("false");
  let fileUrl = data?.map((item: any) => item.file_url);
  fileUrl = fileUrl.find((item: string) => item);
  console.log(fileUrl?.split("uploads/"));
  if (!error) {
    console.log("true");
    const bucketName = "uploads";
    const filePath = fileUrl?.split(`${bucketName}/`)[1];
    console.log(filePath);
    const { error: bucketError } = await supabase.storage
      .from(bucketName)
      .remove([filePath]);
    if (bucketError) {
      return { error: bucketError.message };
    }
  }
  const { error: summaryError } = await supabase
    .from("summaries")
    .delete()
    .eq("id", id);

  if (summaryError) {
    return { error: summaryError.message };
  }
  return { message: "deleted" };
}
