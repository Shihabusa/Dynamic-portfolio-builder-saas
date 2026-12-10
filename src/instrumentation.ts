export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  try {
    const { ensureDemoPortfolio } = await import("@/lib/seed");
    await ensureDemoPortfolio();
  } catch (error) {
    console.error(
      "[vitae] demo seed skipped:",
      error instanceof Error ? error.message : error,
    );
  }
}
