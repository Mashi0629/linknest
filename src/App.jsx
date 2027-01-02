import { useState } from "react"

import {
  Link as LinkIcon,
  Plus,
  Search,
  Bookmark,
  LayoutGrid,
  Star,
  Code,
  BookOpen,
  Palette,
  Briefcase,
  Folder,
  ExternalLink
} from "lucide-react"

import LinkCard from "./components/LinkCard"
import LinkForm from "./components/LinkForm"

import useLocalStorage from "./hooks/useLocalStorage"

import { categories } from "./data/categories"

export default function App() {

  const [links, setLinks] = useLocalStorage("linknest-links", [])

  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All Links")
  const [showFavorites, setShowFavorites] = useState(false)

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingLink, setEditingLink] = useState(null)

  // Add or update link
  const saveLink = (formData) => {

    if (editingLink) {

      setLinks(previous =>
        previous.map(link =>
          link.id === editingLink.id
            ? { ...link, ...formData }
            : link
        )
      )

      setEditingLink(null)

    } else {

      const newLink = {
        id: crypto.randomUUID(),
        ...formData,
        favorite: false,
        createdAt: new Date().toISOString()
      }

      setLinks(previous => [newLink, ...previous])
    }
  }

  // Delete link
  const deleteLink = (id) => {

    if (window.confirm("Are you sure you want to delete this link?")) {
      setLinks(previous =>
        previous.filter(link => link.id !== id)
      )
    }
  }

  // Toggle favorite
  const toggleFavorite = (id) => {

    setLinks(previous =>
      previous.map(link =>
        link.id === id
          ? { ...link, favorite: !link.favorite }
          : link
      )
    )
  }

  // Edit link
  const editLink = (link) => {
    setEditingLink(link)
    setIsFormOpen(true)
  }

  // Filter links
  const filteredLinks = links.filter(link => {

    const matchesSearch =
      link.title.toLowerCase().includes(search.toLowerCase()) ||
      link.url.toLowerCase().includes(search.toLowerCase()) ||
      link.description.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      activeCategory === "All Links" ||
      link.category === activeCategory

    const matchesFavorite =
      !showFavorites || link.favorite

    return matchesSearch && matchesCategory && matchesFavorite
  })

  const icons = {
    "All Links": LayoutGrid,
    Development: Code,
    Learning: BookOpen,
    Design: Palette,
    Work: Briefcase,
    Other: Folder
  }

  return (

    <div className="min-h-screen flex flex-col md:flex-row">

      {/* SIDEBAR */}

      <aside className="w-full md:w-64 bg-white border-r border-gray-100 p-6">

        <div className="flex items-center gap-3 mb-10">

          <div className="bg-violet-600 p-2 rounded-xl text-white">
            <LinkIcon size={25} />
          </div>

          <h1 className="text-2xl font-bold">
            Link<span className="text-violet-600">Nest</span>
          </h1>

        </div>

        <p className="text-xs text-gray-400 uppercase font-semibold mb-4">
          Library
        </p>

        <nav className="space-y-2">

          {categories.map(category => {

            const Icon = icons[category]

            return (

              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category)
                  setShowFavorites(false)
                }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition ${
                  activeCategory === category && !showFavorites
                    ? "bg-violet-50 text-violet-700"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >

                <Icon size={18} />

                {category}

                {category === "All Links" && (
                  <span className="ml-auto text-xs">
                    {links.length}
                  </span>
                )}

              </button>

            )
          })}

          <button
            onClick={() => setShowFavorites(true)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm font-medium ${
              showFavorites
                ? "bg-violet-50 text-violet-700"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            <Star size={18} />
            Favorites
          </button>

        </nav>

        <div className="mt-12 p-4 bg-violet-50 rounded-2xl">

          <Bookmark className="text-violet-600 mb-3" />

          <p className="font-semibold text-sm">
            Your digital library
          </p>

          <p className="text-xs text-gray-500 mt-1">
            Keep all your favourite resources in one place.
          </p>

        </div>

      </aside>


      {/* MAIN CONTENT */}

      <main className="flex-1 p-5 md:p-10">

        {/* HEADER */}

        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">

          <div>
            <p className="text-sm text-gray-400">
              Your personal collection
            </p>

            <h2 className="text-3xl font-bold mt-1">
              {showFavorites
                ? "Favorite Links"
                : activeCategory}
            </h2>
          </div>

          <button
            onClick={() => {
              setEditingLink(null)
              setIsFormOpen(true)
            }}
            className="flex items-center justify-center gap-2 bg-violet-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-violet-700 transition"
          >
            <Plus size={19} />
            Add New Link
          </button>

        </header>


        {/* STATISTICS */}

        <div className="grid grid-cols-2 gap-4 mb-8">

          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <p className="text-sm text-gray-400">Total Links</p>
            <h3 className="text-3xl font-bold mt-2">{links.length}</h3>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <p className="text-sm text-gray-400">Favorites</p>
            <h3 className="text-3xl font-bold mt-2">
              {links.filter(link => link.favorite).length}
            </h3>
          </div>

        </div>


        {/* SEARCH */}

        <div className="relative mb-8">

          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={19}
          />

          <input
            type="text"
            placeholder="Search your saved links..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white border border-gray-100 rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-violet-300"
          />

        </div>


        {/* LINK CARDS */}

        {filteredLinks.length > 0 ? (

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">

            {filteredLinks.map(link => (

              <LinkCard
                key={link.id}
                link={link}
                onEdit={editLink}
                onDelete={deleteLink}
                onFavorite={toggleFavorite}
              />

            ))}

          </div>

        ) : (

          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">

            <div className="bg-violet-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ExternalLink className="text-violet-600" size={28} />
            </div>

            <h3 className="font-bold text-lg">
              No links found
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              {search
                ? "Try another search term."
                : "Start building your personal link collection!"}
            </p>

            {!search && !showFavorites && (

              <button
                onClick={() => setIsFormOpen(true)}
                className="mt-5 bg-violet-600 text-white px-5 py-3 rounded-xl"
              >
                Add Your First Link
              </button>

            )}

          </div>

        )}

      </main>


      {/* ADD / EDIT MODAL */}

      <LinkForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false)
          setEditingLink(null)
        }}
        onSave={saveLink}
        editingLink={editingLink}
      />

    </div>
  )
}