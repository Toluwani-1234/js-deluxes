// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Image from "next/image";
// import { ImageUploader, type UploadedImage } from "@/components/ImageUploader";
// import { createCategory, deleteCategory } from "@/actions/categories";

// type Category = {
//   id: string;
//   name: string;
//   imageUrl: string | null;
//   _count: { products: number };
// };

// export function CategoriesClient({ categories }: { categories: Category[] }) {
//   const router = useRouter();
//   const [name, setName] = useState("");
//   const [images, setImages] = useState<UploadedImage[]>([]);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   async function handleAdd(event: React.FormEvent<HTMLFormElement>) {
//     event.preventDefault();
//     if (!name.trim()) return;
//     setSaving(true);
//     await createCategory({ name, imageUrl: images[0]?.url ?? null });
//     setName("");
//     setImages([]);
//     setSaving(false);
//     router.refresh();
//   }

//   async function handleDelete(id: string) {
//     if (!confirm("Delete this category?")) return;
//     try {
//       await deleteCategory(id);
//       router.refresh();
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Couldn't delete category.",
//       );
//     }
//   }

//   return (
//     <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-8">
//       <div className="overflow-x-auto rounded-2xl border border-line bg-white">
//         <table className="w-full text-sm">
//           <thead>
//             <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-[#a9788c]">
//               <th className="px-5 py-3 font-semibold">Category</th>
//               <th className="px-5 py-3 font-semibold">Products</th>
//               <th className="px-5 py-3" />
//             </tr>
//           </thead>
//           <tbody>
//             {categories.map((category) => (
//               <tr
//                 key={category.id}
//                 className="border-b border-line last:border-0">
//                 <td className="flex items-center gap-3 px-5 py-3">
//                   <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-sand">
//                     {category.imageUrl && (
//                       <Image
//                         src={category.imageUrl}
//                         alt=""
//                         fill
//                         className="object-cover"
//                       />
//                     )}
//                   </div>
//                   <span className="font-medium">{category.name}</span>
//                 </td>
//                 <td className="px-5 py-3 text-[#6d4557]">
//                   {category._count.products}
//                 </td>
//                 <td className="px-5 py-3 text-right">
//                   <button
//                     onClick={() => handleDelete(category.id)}
//                     className="text-xs font-semibold text-red-600">
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//         {error && <p className="px-5 py-3 text-sm text-red-600">{error}</p>}
//       </div>

//       <form
//         onSubmit={handleAdd}
//         className="h-fit rounded-2xl border border-line bg-white p-5">
//         <h2 className="mb-4 font-semibold">Add category</h2>
//         <label className="field mb-4 block">
//           Name
//           <input
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//             className="input"
//           />
//         </label>
//         <label className="field mb-2 block">Cover image (optional)</label>
//         <ImageUploader images={images} onChange={setImages} />
//         <button
//           type="submit"
//           disabled={saving}
//           className="btn-primary mt-4 w-full">
//           {saving ? "Adding…" : "Add category"}
//         </button>
//       </form>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { ImageUploader, type UploadedImage } from "@/components/ImageUploader";

import { createCategory, deleteCategory } from "@/actions/categories";
import { useConfirm } from "@/components/ConfirmDialog";

type Category = {
  id: string;
  name: string;
  imageUrl: string | null;
  _count: { products: number };
};

export function CategoriesClient({ categories }: { categories: Category[] }) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { confirm, ConfirmDialog } = useConfirm();

  async function handleAdd(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) return;

    setSaving(true);

    try {
      await createCategory({
        name,
        imageUrl: images[0]?.url ?? null,
      });

      setName("");
      setImages([]);
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const ok = await confirm({
      title: "Delete this category?",
      description:
        "This action cannot be undone. Categories with products assigned to them cannot be deleted.",
      confirmLabel: "Delete",
    });

    if (!ok) return;

    try {
      await deleteCategory(id);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Couldn't delete category.",
      );
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-8">
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-[#a9788c]">
                <th className="px-5 py-3 font-semibold">Category</th>

                <th className="px-5 py-3 font-semibold">Products</th>

                <th className="px-5 py-3" />
              </tr>
            </thead>

            <tbody>
              {categories.map((category) => (
                <tr
                  key={category.id}
                  className="border-b border-line last:border-0">
                  <td className="flex items-center gap-3 px-5 py-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-sand">
                      {category.imageUrl && (
                        <Image
                          src={category.imageUrl}
                          alt=""
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>

                    <span className="font-medium">{category.name}</span>
                  </td>

                  <td className="px-5 py-3 text-[#6d4557]">
                    {category._count.products}
                  </td>

                  <td className="px-5 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(category.id)}
                      className="text-xs font-semibold text-red-600">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {error && <p className="px-5 py-3 text-sm text-red-600">{error}</p>}
        </div>

        <form
          onSubmit={handleAdd}
          className="h-fit rounded-2xl border border-line bg-white p-5">
          <h2 className="mb-4 font-semibold">Add category</h2>

          <label className="field mb-4 block">
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="input"
            />
          </label>

          <label className="field mb-2 block">Cover image (optional)</label>

          <ImageUploader images={images} onChange={setImages} />

          <button
            type="submit"
            disabled={saving}
            className="btn-primary mt-4 w-full">
            {saving ? "Adding…" : "Add category"}
          </button>
        </form>
      </div>

      {ConfirmDialog}
    </>
  );
}
