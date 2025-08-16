import Image from "next/image";

export default function Home() {
  return  <>
    <h1 className="flex items-center text-5xl font-extrabold dark:text-white">Ustozga salom!<span class="bg-blue-100 text-blue-800 text-2xl font-semibold me-2 px-2.5 py-0.5 rounded-sm dark:bg-blue-200 dark:text-blue-800 ms-2">Ustozlarning eng zurimi?</span></h1>
    <p className="mb-6 text-lg font-normal text-gray-500 lg:text-xl sm:px-16 xl:px-48 dark:text-gray-400">Mening ustozimning ismi Ozodbek Sobirjonovich</p>
    <a href="#" className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900">
      Uning ishtimoiy tarmoqlari
      <svg className="w-3.5 h-3.5 ms-2 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
      </svg>
    </a>
    <img className="rounded-full w-96 h-96" src="https://yastatic.net/naydex/yandex-search/ihtv21266/fc376228Xolq/SSqUd_FMd-SPYgOrn9eearx0NR1kApQn2cIwbHvBkrVJBbTwTZlBB5KD8JiH4UQgzeR3Cpp9mS9J_5_oXX-IezmLdfelSRPQSxYSXkqzn-_89AVNRddAFsgHkCmqZbd1zTBUIPjcUPLyF-As56REdXhx8g_sCfn6rW66PH7vOIsvfZKV8g-UV7zRRdmuBrprbDVRvBTVhz" alt="image description" />
    
    </>
}
