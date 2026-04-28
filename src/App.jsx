import { useState, useEffect } from 'react';

const response = {
  page: 1,
  results: [
    {
      userId: 1, id: 1,
      title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1, id: 2,
      title: "qui est esse",
      body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1, id: 3,
      title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
      body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1, id: 4,
      title: "eum et est occaecati",
      body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit",
      image: "https://picsum.photos/500",
    },
    {
      userId: 1, id: 5,
      title: "nesciunt quas odio",
      body: "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque",
      image: "https://picsum.photos/500",
    }
  ]
};

export default function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`${count} is divisible by 5`);
    }
  }, [count]);

  return (
    <div className="min-h-screen bg-[#D6DDDC]">
      <nav className="flex justify-between items-center p-4 bg-[#08141E] text-[#D6DDDC] shadow-md">
        <h1 className="font-bold text-xl">Qais Ismail</h1>
        <ul className="flex space-x-6 font-medium">
          <li className="cursor-pointer hover:text-[#84B2A8] transition-colors">Home</li>
          <li className="cursor-pointer hover:text-[#84B2A8] transition-colors">Profile</li>
          <li className="cursor-pointer hover:text-[#84B2A8] transition-colors">Contact</li>
        </ul>
      </nav>

      <main className="p-8">
        <section className="mb-12 flex flex-col items-center">
          <h2 className="text-3xl font-bold mb-6 text-[#08141E] !text-[#08141E]">Counter Demo</h2>
          <span className="text-5xl font-semibold mb-6 text-[#08141E] !text-[#08141E]">{count}</span>
          <div className="flex gap-4">
            <button className="px-6 py-2 bg-[#4A6B68] text-white rounded font-bold hover:bg-[#84B2A8] hover:text-[#08141E] transition-all" onClick={() => setCount(c => c - 1)}>-</button>
            <button className="px-6 py-2 bg-[#4A6B68] text-white rounded font-bold hover:bg-[#84B2A8] hover:text-[#08141E] transition-all" onClick={() => setCount(0)}>Reset</button>
            <button className="px-6 py-2 bg-[#4A6B68] text-white rounded font-bold hover:bg-[#84B2A8] hover:text-[#08141E] transition-all" onClick={() => setCount(c => c + 1)}>+</button>
          </div>
        </section>

        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {response.results.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-xl overflow-hidden border-t-4 border-[#4A6B68] flex flex-col">
                <img 
                  src={`${item.image}?random=${item.id}`} 
                  alt={item.title} 
                  className="w-full h-48 object-cover" 
                />
                <div className="p-4 text-center flex flex-col flex-grow">
                  <h3 className="text-lg font-bold mb-4 capitalize text-[#08141E] leading-tight">{item.title}</h3>
                  <p className="text-[#4A6B68] text-sm whitespace-pre-line leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}