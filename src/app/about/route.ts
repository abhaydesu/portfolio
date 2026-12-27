import { corner } from "../v2/corner";

// made ahead of time, and again in the background once it's this old (in
// seconds), so nobody waits for any of it. The football score needs it often
export const dynamic = "force-static";
export const revalidate = 60;

export const GET = () => corner("about");
