import ImageCard from "./ImageCard";
export default function ImageGallery({ images }) {
    return (
        <main className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-3 py-4 sm:grid-cols-2 sm:gap-5 sm:px-5 sm:py-6 lg:grid-cols-3 hover:cursor-pointer ">
            {images.map((image) => (
                <ImageCard
                    key={image.id}
                    url={image.url}
                    title={image.title}
                    description={image.description}
                />
            ))}
        </main>
    );
}



