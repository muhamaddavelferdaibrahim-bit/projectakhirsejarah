export default function HeroIndonesiaWebsite() {

  const heroes = [
    {
      name: 'Ir. Soekarno',
      born: '6 Juni 1901',
      died: '21 Juni 1970',
      role: 'Presiden Pertama Indonesia',
      image:
        'https://upload.wikimedia.org/wikipedia/commons/0/01/Presiden_Sukarno.jpg',

      summary:
        'Ir. Soekarno adalah tokoh utama perjuangan kemerdekaan Indonesia dan presiden pertama Republik Indonesia. Ia dikenal sebagai proklamator bersama Mohammad Hatta yang memerdekakan Indonesia dari penjajahan.',

      history:
        'Ir. Soekarno lahir pada tanggal 6 Juni 1901 di Surabaya, Jawa Timur. Sejak muda, ia aktif dalam organisasi pergerakan nasional dan memperjuangkan kemerdekaan Indonesia.',

      independence:
        'Pada tanggal 17 Agustus 1945, Ir. Soekarno bersama Drs. Mohammad Hatta memproklamasikan kemerdekaan Indonesia di Jakarta.',

      legacy:
        'Ir. Soekarno dikenal sebagai Bapak Proklamator Indonesia dan jasanya sangat besar bagi bangsa Indonesia.'
    },

    {
      name: 'Tan Malaka',
      born: '2 Juni 1897',
      died: '21 Februari 1949',
      role: 'Pejuang Kemerdekaan Indonesia',
      image:
        'https://upload.wikimedia.org/wikipedia/commons/7/79/TanMalaka_DariPendjara_ed3.jpg',

      summary:
        'Tan Malaka adalah salah satu tokoh perjuangan Indonesia yang dikenal sebagai pejuang, pemikir, dan penulis.',

      history:
        'Tan Malaka lahir di Sumatera Barat pada tanggal 2 Juni 1897. Ia aktif dalam perjuangan melawan penjajahan Belanda dan pernah belajar di Belanda.',

      independence:
        'Tan Malaka memperjuangkan kemerdekaan Indonesia melalui tulisan, pidato, dan organisasi perjuangan.',

      legacy:
        'Tan Malaka diangkat sebagai Pahlawan Nasional Indonesia karena jasa dan perjuangannya bagi bangsa Indonesia.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">

      {/* HEADER */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <h1 className="text-3xl font-bold text-gray-800">
            Wikipedia Pahlawan Indonesia
          </h1>

          <input
            type="text"
            placeholder="Cari tokoh..."
            className="border rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>
      </header>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[250px_1fr] gap-8 px-6 py-8">

        {/* SIDEBAR */}
        <aside className="bg-white rounded-2xl shadow p-5 h-fit sticky top-24">

          <h2 className="text-xl font-bold mb-4 border-b pb-2">
            Daftar Tokoh
          </h2>

          <ul className="space-y-3 text-blue-700">

            {heroes.map((hero, index) => (
              <li key={index}>
                <a
                  href={`#hero-${index}`}
                  className="hover:underline"
                >
                  {hero.name}
                </a>
              </li>
            ))}

          </ul>

        </aside>

        {/* MAIN */}
        <main className="space-y-10">

          {heroes.map((hero, index) => (

            <article
              key={index}
              id={`hero-${index}`}
              className="bg-white rounded-2xl shadow-lg p-6"
            >

              <div className="flex flex-col lg:flex-row gap-6">

                {/* IMAGE + INFO */}
                <div className="lg:w-1/3">

                  <img
                    src={hero.image}
                    alt={hero.name}
                    className="rounded-xl w-full object-cover"
                  />

                  <div className="border mt-4 rounded-xl overflow-hidden text-sm">

                    <div className="bg-gray-200 font-bold text-center py-2">
                      Informasi Tokoh
                    </div>

                    <div className="p-4 space-y-2">

                      <p>
                        <span className="font-bold">Nama:</span> {hero.name}
                      </p>

                      <p>
                        <span className="font-bold">Lahir:</span> {hero.born}
                      </p>

                      <p>
                        <span className="font-bold">Wafat:</span> {hero.died}
                      </p>

                      <p>
                        <span className="font-bold">Peran:</span> {hero.role}
                      </p>

                    </div>
                  </div>

                </div>

                {/* ARTICLE */}
                <div className="lg:w-2/3">

                  <h2 className="text-5xl font-bold mb-4 border-b pb-3">
                    {hero.name}
                  </h2>

                  <p className="text-lg leading-relaxed mb-8 text-gray-700">
                    {hero.summary}
                  </p>

                  {/* SEJARAH */}
                  <section className="mb-8">

                    <h3 className="text-3xl font-semibold mb-3 border-b pb-2">
                      Sejarah
                    </h3>

                    <p className="leading-relaxed text-gray-700 text-lg">
                      {hero.history}
                    </p>

                  </section>

                  {/* KEMERDEKAAN */}
                  <section className="mb-8">

                    <h3 className="text-3xl font-semibold mb-3 border-b pb-2">
                      Peran Dalam Kemerdekaan
                    </h3>

                    <p className="leading-relaxed text-gray-700 text-lg">
                      {hero.independence}
                    </p>

                  </section>

                  {/* WARISAN */}
                  <section>

                    <h3 className="text-3xl font-semibold mb-3 border-b pb-2">
                      Warisan
                    </h3>

                    <p className="leading-relaxed text-gray-700 text-lg">
                      {hero.legacy}
                    </p>

                  </section>

                </div>

              </div>

            </article>

          ))}

        </main>

      </div>

      {/* FOOTER */}
      <footer className="bg-white border-t py-6 text-center text-gray-600 mt-10">
        <p>© 2026 Ensiklopedia Tokoh Pahlawan Indonesia</p>
      </footer>

    </div>
  );
}