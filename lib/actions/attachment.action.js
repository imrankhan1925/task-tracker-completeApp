"use server";
import { revalidatePath } from "next/cache";
import prisma from "../prisma";
import { del,list } from "@vercel/blob";
// export async function insertFile(e)
// {
//     const f=e.form.get('fileName');
//   // const data =await fileUploader(file);
//    console.log("data receiveing from file uploader",f);
// }
export async function allUrls(e) {
    const listofuser=await list();
    console.log(listofuser);
    return listofuser;
}
export async function deleteurls(url) {
    await del(url);
    console.log("url is deleted");
}