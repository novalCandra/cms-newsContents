import { useEffect, useState } from "react";
import AsidebarCompoents from "../components/Aside";
import { ConfigSidebar } from "../config/configSidebar";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import ImageNotBagounrd from "../../public/icon/baground_news.png";
type TypeNews = [
  {
    id: number;
    category: string;
    title: string;
    summary: string;
    image_url: string;
    source_url: string;
    published_at: string;
  },
];

export default function HomePage() {
  const [newsData, setNewsData] = useState<TypeNews | []>([]);
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    const getNewsData = async () => {
      const token: string = sessionStorage.getItem("token")!;
      try {
        setLoading(true);
        const request = await fetch(`${import.meta.env.VITE_API_URL}/news`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const response = await request.json();
        setNewsData(response?.data ?? []);
      } catch (error) {
        setLoading(false);
        return console.log(error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(getNewsData, 300);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="container bg-on-primary flex flex-col justify-center relative max-w-full">
      <header className="flex flex-col space-y-4 px-4 py-4 md:px-28 md:py-8">
        {/*<h1 className="text-3xl md:text-4xl font-bold font-sans">
          Welcome Noval 👋
        </h1>*/}
        <p className="text-md md:text-xl font-semibold text-black font-sans">
          Explore the latest news curated on Sari.ai. Catch up on top stories
          and follow real-time updates as they happen.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 px-4 pt-2 pb-10 md:px-28 gap-x-0 md:gap-x-8 gap-y-8 md:gap-y-6">
        <SkeletonTheme baseColor="#e0e0e0" highlightColor="#f5f5f5">
          {loading
            ? Array.from({ length: 60 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-white w-full h-full md:h-180 lg:h-120 flex flex-col space-y-4 px-6 py-4 rounded-2xl ring-2 ring-black shadow-level-2"
                >
                  <Skeleton height={208} className="rounded-2xl" />
                  <div className="flex flex-row justify-between">
                    <Skeleton height={80} />
                    <Skeleton height={100} />
                  </div>
                  <Skeleton height={28} width={"90%"} />
                  <Skeleton count={2} />
                </div>
              ))
            : newsData?.map((item) => (
                <div
                  key={item.id}
                  className="bg-white w-full h-full md:h-140 lg:h-120 flex flex-col space-y-4 px-6 py-4 rounded-2xl ring-2 ring-black shadow-level-2"
                >
                  <img
                    src={item.image_url ?? ImageNotBagounrd}
                    className="w-100 h-52 md:w-full object-cover rounded-2xl ring-2 ring-black shadow-level-1"
                    alt="foto"
                  />
                  <div className="flex flex-row justify-between">
                    <p className="text-black font-sans font-bold">
                      {item.category}
                    </p>
                    <p className="text-gray-500 font-sans font-bold">
                      {item.published_at}
                    </p>
                  </div>
                  <h2 className="text-2xl font-sans font-bold">{item.title}</h2>
                  <p className="text-body-md font-sans text-gray-800 line-clamp-2">
                    {item.summary}
                  </p>
                  <hr className="text-gray-300" />
                  <a
                    href={item.source_url ?? "#"}
                    target="_blank"
                    className="font-semibold bg-primary text-white w-full rounded-sm border-2 border-black text-center h-12 flex flex-col justify-center items-center text-lg shadow-level-2 "
                  >
                    Link Berita
                  </a>
                </div>
              ))}
        </SkeletonTheme>
      </section>
      <AsidebarCompoents ConfigSidebar={ConfigSidebar} />
    </div>
  );
}
