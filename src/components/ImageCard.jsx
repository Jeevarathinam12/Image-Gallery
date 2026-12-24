export default function ImageCard({ url, title, description }) {
  return (
    <article className="group cursor-pointer overflow-hidden rounded-lg border border-slate-300 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="overflow-hidden">
        <img
          className="aspect-3/2 w-full object-cover transition duration-500 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          src={url}
          alt={title}
          loading="lazy"
        />
      </div>
      <div className="px-4 pt-3.5 pb-4">
        <h2 className="mb-1.5 text-lg font-semibold text-slate-900 transition-colors group-hover:text-blue-600">
          {title}
        </h2>
        <p className="leading-relaxed text-slate-600">{description}</p>
      </div>
    </article>
  );
}

