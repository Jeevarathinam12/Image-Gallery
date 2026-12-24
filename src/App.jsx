import ImageGallery from "./components/ImageGallery";
export default function App() {

    const images = [
        { id: 1, url: "https://picsum.photos/id/1015/600/400", title: "River Valley", description: "A river winding between steep, rocky hills." },
        { id: 2, url: "https://picsum.photos/id/1018/600/400", title: "Mountain Ridge", description: "Green slopes under a cloudy mountain sky." },
        { id: 3, url: "https://picsum.photos/id/1025/600/400", title: "Cozy Pug", description: "A pug wrapped up warmly in a blanket." },
        { id: 4, url: "https://picsum.photos/id/1040/600/400", title: "Old Castle", description: "A grand castle surrounded by trees." },
        { id: 5, url: "https://picsum.photos/id/1069/600/400", title: "Jellyfish", description: "Orange jellyfish drifting in deep blue water." },
        { id: 6, url: "https://picsum.photos/id/237/600/400", title: "Black Puppy", description: "A black puppy looking up with curious eyes." },
        { id: 7, url: "https://picsum.photos/id/1074/600/400", title: "Lioness", description: "A lioness resting and watching quietly." },
        { id: 8, url: "https://picsum.photos/id/1084/600/400", title: "Walrus", description: "Walruses resting close together." },
        { id: 9, url: "https://picsum.photos/id/1080/600/400", title: "Strawberries", description: "A fresh batch of ripe red strawberries." },
        { id: 10, url: "https://picsum.photos/id/111/600/400", title: "Vintage Car", description: "A close look at a classic old car." },
        { id: 11, url: "https://picsum.photos/id/24/600/400", title: "Open Book", description: "The pages of an open book." },
        { id: 12, url: "https://picsum.photos/id/1011/600/400", title: "Canoe Ride", description: "A person paddling a canoe on a calm lake." },
    ];
    
    return (
        <>
            <header className="mx-auto max-w-6xl px-3 pt-8 sm:px-5 text-center">
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Image Gallery</h1>
                <p className="text-slate-600 font-bold">Total Image - {images.length}</p>
            </header>
            <ImageGallery images={images} />
        </>
    );
}

