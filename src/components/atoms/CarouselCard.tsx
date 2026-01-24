import Link from "next/link";

interface CarouselCardProps {
    id: string;
    name: string;
    image: string;
    isActive: boolean;
}

export default function CarouselCard({ id, name, image, isActive }: CarouselCardProps) {
    return (
        <div
            className={`
        relative rounded-3xl overflow-hidden transition-all duration-500 ease-out cursor-pointer
        ${isActive ? "w-72 h-96" : "w-56 h-80"}
        ${isActive ? "opacity-100" : "opacity-70"}
      `}
        >
            <div
                className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-800"
                style={{
                    backgroundImage: `url(${image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

            {isActive && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                    <h3 className="text-2xl font-bold text-white text-center mb-6 drop-shadow-lg">
                        {name.toUpperCase()}
                    </h3>
                    <Link
                        href={`/game/${id}`}
                        className="px-8 py-3 border-2 border-white text-white text-sm font-semibold rounded-full hover:bg-white hover:text-slate-900 transition-all"
                    >
                        EXPLORAR
                    </Link>
                </div>
            )}

            {!isActive && (
                <div className="absolute inset-0 flex items-end justify-center pb-6">
                    <h3 className="text-lg font-bold text-white/80 text-center px-4 drop-shadow-lg">
                        {name}
                    </h3>
                </div>
            )}
        </div>
    );
}
