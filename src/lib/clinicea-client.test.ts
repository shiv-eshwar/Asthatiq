import { describe, expect, it } from "vitest";

import { CliniceaClient } from "./clinicea-client";

describe("CliniceaClient", () => {
  it("uses configurable token header and session query authentication", async () => {
    const calls: Array<[URL | RequestInfo, RequestInit | undefined]> = [];
    const fetcher = async (
      input: URL | RequestInfo,
      init?: RequestInit
    ): Promise<Response> => {
      calls.push([input, init]);
      return Response.json({ ok: true });
    };
    const client = new CliniceaClient({
      baseUrl: "https://api.clinicea.com/api/v3",
      token: "session-token",
      authHeaderName: "Token",
      tokenPrefix: "",
      sessionID: "session-token",
      fetcher: fetcher as typeof fetch,
    });

    await client.request("/api/v3/organization/getChanges", {
      query: {
        pageNo: 1,
      },
    });

    expect(calls).toHaveLength(1);
    const [url, init] = calls[0] as [URL, RequestInit];
    expect(String(url)).toBe(
      "https://api.clinicea.com/api/v3/organization/getChanges?pageNo=1&sessionID=session-token"
    );
    expect((init?.headers as Headers).get("Token")).toBe("session-token");
    expect((init?.headers as Headers).get("Authorization")).toBeNull();
  });
});
