import { put,del } from '@vercel/blob';
import { NextResponse } from 'next/server';
 
export async function POST(request) {
  const { searchParams } = new URL(request.url);
  const filename = searchParams.get('filename');
 //console.log("file name i s",filename);
  const blob = await put(filename, request.body, {
    access: 'public',
  });
 //console.log("inserted and link i s",blob);
  return NextResponse.json(blob);
}
export async function DELETE(request) {
    const { searchParams } = new URL(request.url);
    const filename = searchParams.get('filename');
   
    const blob = await put(filename, request.body, {
      access: 'public',
    });
   
    return NextResponse.json(blob);
  }