import { NextRequest, NextResponse } from "next/server";

const REPO_REGEX = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

export async function GET(request: NextRequest) {
  const repo = request.nextUrl.searchParams.get("repo");

  if (!repo || !REPO_REGEX.test(repo)) {
    return NextResponse.json({ stars: null }, { status: 200 });
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "emiliano-portfolio",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json({ stars: null }, { status: 200 });
    }

    const data = (await response.json()) as {
      stargazers_count?: number;
      forks_count?: number;
    };

    return NextResponse.json(
      {
        stars:
          typeof data.stargazers_count === "number"
            ? data.stargazers_count
            : null,
        forks:
          typeof data.forks_count === "number" ? data.forks_count : null,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ stars: null }, { status: 200 });
  }
}
