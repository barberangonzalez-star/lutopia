import { getSupabaseAdmin } from "@/lib/supabase";
import { createBusiness } from "./actions";

export const dynamic = "force-dynamic";

export default async function NegociosPage() {
  const supabase = getSupabaseAdmin();
  const { data: businesses, error } = await supabase
    .from("businesses")
    .select("id, name, slug, color, created_at")
    .order("created_at", { ascending: true });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-semibold mb-1">Negocios</h1>
        <p className="text-neutral-400 text-sm">
          Los negocios que administrás desde Lutopia.
        </p>
      </div>

      {error && (
        <p className="text-sm text-red-400">
          No se pudo cargar la lista: {error.message}
        </p>
      )}

      {!error && businesses?.length === 0 && (
        <p className="text-sm text-neutral-500">Todavía no agregaste ningún negocio.</p>
      )}

      {!error && businesses?.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {businesses.map((business) => (
            <li
              key={business.id}
              className="flex items-center gap-3 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3"
            >
              <span
                className="h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: business.color }}
              />
              <div>
                <p className="font-medium">{business.name}</p>
                <p className="text-xs text-neutral-500">{business.slug}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4 max-w-sm">
        <h2 className="text-sm font-medium mb-3">Agregar negocio</h2>
        <form action={createBusiness} className="space-y-3">
          <div>
            <label className="block text-xs text-neutral-400 mb-1" htmlFor="name">
              Nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full rounded-md bg-neutral-950 border border-neutral-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs text-neutral-400 mb-1" htmlFor="color">
              Color
            </label>
            <input
              id="color"
              name="color"
              type="color"
              defaultValue="#6366f1"
              className="h-9 w-16 rounded-md border border-neutral-800 bg-neutral-950 p-1"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium py-2 transition"
          >
            Agregar
          </button>
        </form>
      </div>
    </div>
  );
}
