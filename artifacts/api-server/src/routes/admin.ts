import { Router, type IRouter } from "express";
import { ADMIN_AUTH_COOKIE } from "../lib/adminAuth";

const router: IRouter = Router();

router.post("/admin/login", async (req, res): Promise<void> => {
  delete (req.session as any).adminAuthenticated;
  delete (req.session as any).adminUsername;
  res.clearCookie(ADMIN_AUTH_COOKIE, { path: "/" });
  res.status(410).json({ error: "Admin login has been permanently disabled" });
});

router.post("/admin/logout", async (req, res): Promise<void> => {
  req.session.destroy(() => {
    res.clearCookie(ADMIN_AUTH_COOKIE, { path: "/" });
    res.json({ authenticated: false, username: null });
  });
});

router.get("/admin/me", async (req, res): Promise<void> => {
  const session = req.session as any;
  if (!session?.adminAuthenticated) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  res.json({ authenticated: true, username: session.adminUsername ?? null });
});

export default router;
