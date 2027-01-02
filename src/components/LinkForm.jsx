import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { categories } from "../data/categories"

export default function LinkForm({
  isOpen,
  onClose,
  onSave,
  editingLink
}) {

  const initialForm = {
    title: "",
    url: "",
    description: "",
    category: "Development"
  }

  const [form, setForm] = useState(initialForm)

  useEffect(() => {
    if (editingLink) {
      setForm({
        title: editingLink.title,
        url: editingLink.url,
        description: editingLink.description,
        category: editingLink.category
      })
    } else {
      setForm(initialForm)
    }
  }, [editingLink, isOpen])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()

    let cleanUrl = form.url.trim()

    if (!/^https?:\/\//i.test(cleanUrl)) {
      cleanUrl = `https://${cleanUrl}`
    }

    try {
      const parsedUrl = new URL(cleanUrl)

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        return alert("Please enter a valid URL.")
      }

      onSave({
        ...form,
        url: parsedUrl.href
      })

      setForm(initialForm)
      onClose()

    } catch {
      alert("Please enter a valid URL.")
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl"
      >

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-xl font-bold">
            {editingLink ? "Edit Link" : "Add New Link"}
          </h2>

          <button type="button" onClick={onClose}>
            <X />
          </button>

        </div>

        <div className="space-y-4">

          <input
            required
            placeholder="Link title"
            value={form.title}
            onChange={e =>
              setForm({ ...form, title: e.target.value })
            }
            className="w-full border rounded-lg p-3 outline-violet-500"
          />

          <input
            required
            type="text"
            placeholder="https://example.com"
            value={form.url}
            onChange={e =>
              setForm({ ...form, url: e.target.value })
            }
            className="w-full border rounded-lg p-3 outline-violet-500"
          />

          <textarea
            placeholder="Short description"
            value={form.description}
            onChange={e =>
              setForm({ ...form, description: e.target.value })
            }
            className="w-full border rounded-lg p-3 outline-violet-500"
            rows="3"
          />

          <select
            value={form.category}
            onChange={e =>
              setForm({ ...form, category: e.target.value })
            }
            className="w-full border rounded-lg p-3 outline-violet-500"
          >
            {categories.slice(1).map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

        </div>

        <button
          type="submit"
          className="w-full bg-violet-600 text-white rounded-lg p-3 mt-6 font-semibold hover:bg-violet-700"
        >
          {editingLink ? "Update Link" : "Save Link"}
        </button>

      </form>

    </div>
  )
}