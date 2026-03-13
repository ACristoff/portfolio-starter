import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");
  if (secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const type = body?._type as string | undefined;
    const slug = body?.slug?.current as string | undefined;

    const paths = getPathsToRevalidate(type, slug);

    for (const path of paths) {
      revalidatePath(path);
    }

    return NextResponse.json({ revalidated: true, paths, type, slug });
  } catch (err) {
    return NextResponse.json(
      { message: "Error revalidating", error: String(err) },
      { status: 500 },
    );
  }
}

function getPathsToRevalidate(
  type: string | undefined,
  slug: string | undefined,
): string[] {
  switch (type) {
    case "project":
      return [
        "/",
        "/projects",
        ...(slug ? [`/projects/${slug}`] : []),
        "/sitemap.xml",
      ];
    case "person":
      return ["/", "/about"];
    case "settings":
      return ["/", "/about", "/projects"];
    default:
      return ["/"];
  }
}
