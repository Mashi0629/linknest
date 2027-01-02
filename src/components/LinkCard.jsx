import {
  ExternalLink,
  Pencil,
  Trash2,
  Star,
  Copy
} from "lucide-react"

export default function LinkCard({
  link,
  onEdit,
  onDelete,
  onFavorite
}) {

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link.url)
      alert("Link copied!")
    } catch {
      alert("Could not copy the link.")
    }
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition">

      <div className="flex justify-between items-start">

        <div className="min-w-0">

          <span className="text-xs font-semibold text-violet-600 bg-violet-50 px-3 py-1 rounded-full">
            {link.category}
          </span>

          <h3 className="font-bold text-lg mt-4 truncate">
            {link.title}
          </h3>

          <p className="text-sm text-gray-500 mt-2 line-clamp-2">
            {link.description}
          </p>

        </div>

        <button
          onClick={() => onFavorite(link.id)}
          className="text-yellow-500 ml-3"
          title="Toggle favorite"
        >
          <Star
            size={20}
            fill={link.favorite ? "currentColor" : "none"}
          />
        </button>

      </div>

      <p className="text-xs text-gray-400 mt-4 truncate">
        {link.url}
      </p>

      <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">

        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-violet-600 text-sm font-semibold"
        >
          Visit <ExternalLink size={15} />
        </a>

        <div className="flex gap-3">

          <button onClick={copyLink} title="Copy URL">
            <Copy size={17} className="text-gray-500" />
          </button>

          <button onClick={() => onEdit(link)} title="Edit">
            <Pencil size={17} className="text-blue-500" />
          </button>

          <button onClick={() => onDelete(link.id)} title="Delete">
            <Trash2 size={17} className="text-red-500" />
          </button>

        </div>

      </div>

    </div>
  )
}