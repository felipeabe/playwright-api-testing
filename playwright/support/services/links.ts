import { APIRequestContext } from "@playwright/test";
import { linkType } from "../types/linkType";

export const linksService = (request: APIRequestContext) => {
  const createLink = async (link: linkType, token: string) => {
    return await request.post("http://localhost:3334/api/links", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: link,
    });
  };
  const createAndReturnLinkId = async (link: linkType, token: string) => {
    const response = await createLink(link, token);
    const body = await response.json();
    return body.data.id;
  };

  const getLinks = async (token: string) => {
    return await request.get("/api/links", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  };

  const removeLink = async (linkId: string, token: string) => {
    return await request.delete(`/api/links/${linkId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  };
  return {
    createLink,
    getLinks,
    createAndReturnLinkId,
    removeLink,
  };
};
