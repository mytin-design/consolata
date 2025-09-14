// AboutUsPage.jsx
import React from 'react';
import trcate from './images/trcatherine.jpg';
import trfaith from './images/faith.png';
import ashleychela from './images/prefects/ashley-chela.JPG';
import ashleywangui from './images/prefects/ashley-wangui.JPG';
import ericknderitu from './images/prefects/erick-nderitu.JPG';
import jeffngari from './images/prefects/ngari.JPG';
import lemuelnandwadorm from './images/lemuelnandwadorm.jpg';
import preciousngendo from './images/prefects/precious-ngendo.JPG';
import austin from './images/prefects/austin-kibungi.JPG';
import joywinner from './images/prefects/joywinner-wanjiku.JPG';
import tashley from './images/prefects/tashley-kwamboka.JPG';
import leon from './images/prefects/leon-nduhiu.JPG';
import laquisha from './images/prefects/laquisha-wanjiku.JPG';
import raymond from './images/prefects/raymond-mwangi.JPG';
import joywairimu from './images/prefects/joy-wairimu.JPG';
import ian from './images/prefects/ian.JPG';
import laureenemily from './images/prefects/laureen-emily.JPG';
import adrian from './images/prefects/ndungu-adrian.JPG';
import bakarikimathi from './images/prefects/bakari-kimathi.JPG';
import giftwangui from './images/prefects/gift-wangui.JPG';
import melvinmugambi from './images/prefects/melvin-mugambi.JPG';
import brighton from './images/prefects/brighton-muriithi.JPG';
import ryan from './images/prefects/ryan-ngari.JPG';
import muchiri from './images/prefects/ryan-muchiri.JPG';
import sandra from './images/prefects/sandra.JPG';
import elizabeth from './images/prefects/elizabeth.JPG';
import fahiem from './images/prefects/fahiem-njoroge.JPG';
import xgirl from './images/prefects/4xgirlprefect.JPG';
import yboy from './images/prefects/4yboyprefect.JPG';
import xgirltwo from './images/prefects/4xgirl2prefect.JPG';
import ygirl from './images/prefects/4ygirlprefect.JPG';
import ygirltwo from './images/prefects/4ygirl2prefect.JPG';




// Define the AboutUsPage functional component
function AboutUsPage() {
  return (
    // Main container with overall styling
    <main className="min-h-screen bg-gray-100 font-inter text-gray-800 p-4 md:p-8">
      {/* Hero section with background image and title */}
      <div
        className="relative h-64 md:h-96 flex items-center justify-center bg-cover bg-center rounded-xl shadow-xl overflow-hidden mb-8"
        style={{ backgroundImage: "url('./images/hero-bg.jpg')" }} // Placeholder background image
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center p-6 rounded-xl">
          <h2 className="text-4xl md:text-6xl font-extrabold italic text-white text-center leading-tight drop-shadow-lg">
            Student Leadership
          </h2>
          <p className="text-xl md:text-2xl uppercase text-white mt-2 tracking-wide drop-shadow-md">
            Guidance | Mentorship | Inspiration
          </p>
        </div>
      </div>

      {/* Main content section for About Info and People */}
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        {/* About Info - History, Mission, Vision, Values */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-200">
          <div className="space-y-6">
            <p className="text-2xl md:text-3xl font-bold text-blue-700 mb-4">
              Consolata School - Nyeri Student Leadership
            </p>
            <p className="text-gray-700 leading-relaxed text-base md:text-lg">
              Consolata School - Nyeri (Primary & JS) Student Leadership was started with the intention of promoting peer guidance and direction.
            </p>

            <p className="text-2xl font-bold text-blue-700 mt-6">
              Student Leadership Mission
            </p>
            <p className="text-gray-700 leading-relaxed text-base md:text-lg">
              To create a path, that inspires.
            </p>

            <p className="text-2xl font-bold text-blue-700 mt-6">
              Student Leadership Vision
            </p>
            <p className="text-gray-700 leading-relaxed text-base md:text-lg">
              To offer guidance and direction.
            </p>

            <p className="text-2xl font-bold text-blue-700 mt-6">
              Core Values
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 text-base md:text-lg pl-4">
              <li>Integrity</li>
              <li>Discipline</li>
              <li>Faith</li>
              <li>Self-Control</li>
            </ul>
          </div>
        </div>

        {/* About People/Officers Section */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Officer Box: Md. Catherine */}
            <div className="relative overflow-hidden rounded-xl shadow-md group transform transition-transform duration-300 hover:scale-105">
              <img
                src={trcate}
                alt="Deputy Principal (Js Section), CPS"
                className="w-full h-68 object-cover  rounded-t-xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-900 to-transparent text-white p-4 pt-8 rounded-b-xl">
                <p className="font-bold text-xl">Md. Catherine</p>
                <p className="text-sm text-gray-200">Deputy Principal (JS Section).</p>
              </div>
            </div>

            {/* Officer Box: Md. Faith */}
            <div className="relative overflow-hidden rounded-xl shadow-md group transform transition-transform duration-300 hover:scale-105">
              <img
                src={trfaith}
                alt="Deputy Principal (Primary Section), CPS"
                className="w-full h-68 object-cover  rounded-t-xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-900 to-transparent text-white p-4 pt-8 rounded-b-xl">
                <p className="font-bold text-xl">Md. Faith</p>
                <p className="text-sm text-gray-200">Deputy Principal (Pry Section).</p>
              </div>
            </div>

            {/* Officer Box: Ashley Chelangat */}
            <div className="relative overflow-hidden rounded-xl shadow-md group transform transition-transform duration-300 hover:scale-105">
              <img
                src={ashleychela}
                alt="President, CPS"
                className="w-full h-68 object-cover  rounded-t-xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-900 to-transparent text-white p-4 pt-8 rounded-b-xl">
                <p className="font-bold text-xl">Ashley Chelangat.</p>
                <p className="text-sm text-gray-200">President, Consolata School - Nyeri.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End About Us Section */}

      <br />
      <br />

      {/* Start All Prefects Section */}
      <div className="container mx-auto px-4 py-8">
        <h3 className="text-3xl md:text-4xl font-extrabold text-center mb-8 text-blue-800">Our Student Leaders</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {/* Prefect Profile: Erick Nderitu */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={ericknderitu}
              alt="Erick Nderitu Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Erick Nderitu</span>
              <span className="text-sm text-gray-200">Deputy President</span>
            </div>
            {/* Default visible text */}
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Erick Nderitu</span>
                <span className="text-sm text-gray-600">Deputy President</span>
            </div>
          </div>

          {/* Prefect Profile: Jeff Ngari */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={jeffngari}
              alt="Jeff Ngari Prefect Profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Jeff Ngari</span>
              <span className="text-sm text-gray-200">Dining Hall Prefect (JS)</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Jeff Ngari</span>
                <span className="text-sm text-gray-600">Dining Hall Prefect (JS)</span>
            </div>
          </div>

          {/* Prefect Profile: Ashley Wangui */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={ashleywangui}
              alt="Ashley Wangui Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Ashley Wangui</span>
              <span className="text-sm text-gray-200">Compound Prefect</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Ashley Wangui</span>
                <span className="text-sm text-gray-600">Compound Prefect</span>
            </div>
          </div>

          {/* Prefect Profile: Lemuel Nandwa */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={lemuelnandwadorm}
              alt="Lemuel Nandwa Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Lemuel Nandwa</span>
              <span className="text-sm text-gray-200">Dormitory Boys</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Lemuel Nandwa</span>
                <span className="text-sm text-gray-600">Dormitory Boys</span>
            </div>
          </div>

          {/* Prefect Profile: Precious Ngendo */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={preciousngendo}
              alt="Precious Ngendo Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              {/* SVG icon - retained for specific styling */}
              <svg width="20px" height="20px" viewBox="0 0 20 20" version="1.1" xmlnsXlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" className="mb-1">
                <defs>
                  <image width="96" height="96" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAABHNCSVQICAgIfAhkiAAABBJJREFUeJztnN1d2zAUxc/tr+/NBnUnKBvUnYB0Atig6STABKETQCeImYAwAekESSc4fbBDAkSyZEmWndz/oyFHR/fGV471ASiKoiiKoiiKoiiKoiiKoiiKoijKMSOhAiQLAOcApgAmAM5CNSOzBLABcA/gj4is8tqJBMkzkguOjwXJoX1J/CB5lTmIMbjKHUfAswSRnAC4A1AmcdM/FYAfIrLJZcA3AQscT/C3VCLyPVfjH1z/keQ1ji/4AFA2fRsurAdcGxuSMw5wcGu8zxqPNoK8k5yQnJNcN3p3TcmO0omFxfhttIYS0gTo1tKPRYD2z73A73Mfw3hhC35wAz3TkoTCU6sk+WjRW8cwPDOIbziCb/5bWN8JpnI089CYWwL/QgzDVYjZIWL5UlUOnzWVm04J+Ojg95PheqvZAVMZrpv6CpIlgCv0/aol2a2VGdd+0aPcJInTKSeAnuVGE+CBrV9sf7p5i/HJKqnRMWMJ5twj8BWbH3CaAE88gnyIDclLF71kRoOFMxMQ/Gse+P2jCfCkQ+Bfyo2PXjKjwcKZ8Qj8u3Ljo5fMaLDw+3YuWA+A+08fj8218wTtuXCw3PjoJTMaLLzTn5J8dgjGM8lpxHZtWMuNj14yo8HC6Dy3HGUu16J/GVMvmdEIutcdgr8leAYrdr9GlQDWZSeUoHIUu19d9Von5U0iItJ5URfJZwBF1883rETkS4CHqP3qquc8KR8L1jW2iCBVhN4FQ6D3BCDuygpNQAe+DlQrC72PAaEDeGofRz8GKK/JkYCngWplIUcClgPVykKOBISvFkujlYVcP8RWAD53/XzDXxEpAjyc9CAcY1HXaBeGeRH7ncmerr6MyyqMzkmIspbfon8RUy+Z0WDhnf6U5Moh8Cv2NyGz4ClMyLxpZ8p6gdNyr5llcy36Ox+HhJP1hNFxT0nmwjEBZL00sbUsaQI88UjAlgV1WUo8OiRgy8GylAnwJCAB5IGy1DVO+jb0Pb8d/mcC4JZ9HHtwndA87eSr5+m2jAur0lqdMy49Itu+4ut9GJ0jLj2i+37i5MnwHQrDm4XvCs07/w3zi/Qvyw5JcBlEDadJFI6fHaolIbrxlNTRKQSkTMAvwD8S2HqIDTvqV1zvBu1TRvvfDZqO5WlGIYLi/48uIGeoX0PWOGp1VaWVrFMm3bLs+nQ4O8Etu/3rQK0TU9LcY7BYftxNWvWe2oHNzA33l32+8Y4rua2ScQmWvD3GgiZwRo62Q5s8j2yrALwLY2VbDyISJmrcd93QVMADymMZOIBmRf4eiVARDbNt+UmjZ1euRGRMueJiUGwHtxsT0dDxXsDXkpiHV08xe7o4qEtGX/C7uji+6M5ulhRFEVRFEVRFEVRFEVRFEVRFEVRRsF/sHKaretP9CMAAAAASUVORK5CYII=" id="img_chev3" />
                </defs>
                <g>
                  <use xlinkHref="#img_chev3" fill="#FFFFFF" stroke="none" transform="scale(0.20833333 0.20833333)" />
                </g>
              </svg>
              <span className="text-base font-semibold">Precious Ngendo</span>
              <span className="text-sm text-gray-200">Dormitory Girls</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Precious Ngendo</span>
                <span className="text-sm text-gray-600">Dormitory Girls</span>
            </div>
          </div>

          {/* Prefect Profile: Austin Kibungi */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={austin}
              alt="Austin Kibungi Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Austin Kibungi</span>
              <span className="text-sm text-gray-200">Laboratory</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Austin Kibungi</span>
                <span className="text-sm text-gray-600">Laboratory</span>
            </div>
          </div>

          {/* Prefect Profile: JoyWinner Wanjiku */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={joywinner}
              alt="JoyWinner Wanjiku Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">JoyWinner Wanjiku</span>
              <span className="text-sm text-gray-200">Chapel</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">JoyWinner Wanjiku</span>
                <span className="text-sm text-gray-600">Chapel</span>
            </div>
          </div>

          {/* Prefect Profile: Tashley Kwamboka */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={tashley}
              alt="Tashley Kwamboka Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Tashley Kwamboka</span>
              <span className="text-sm text-gray-200">Deputy Dining Hall (JS)</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Tashley Kwamboka</span>
                <span className="text-sm text-gray-600">Deputy Dining Hall (JS)</span>
            </div>
          </div>

          {/* Prefect Profile: Leon Nduhiu */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={leon}
              alt="Leon Nduhiu Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Leon Nduhiu.</span>
              <span className="text-sm text-gray-200">Entertainment</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Leon Nduhiu.</span>
                <span className="text-sm text-gray-600">Entertainment</span>
            </div>
          </div>

          {/* Prefect Profile: Laquisha Wanjiku */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={laquisha}
              alt="Laquisha Wanjiku Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Laquisha Wanjiku</span>
              <span className="text-sm text-gray-200">Games & Sports</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Laquisha Wanjiku</span>
                <span className="text-sm text-gray-600">Games & Sports</span>
            </div>
          </div>

          {/* Prefect Profile: Raymond Mwangi */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={raymond}
              alt="Raymond Mwangi Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Raymond Mwangi</span>
              <span className="text-sm text-gray-200">Clubs & Societies</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Raymond Mwangi</span>
                <span className="text-sm text-gray-600">Clubs & Societies</span>
            </div>
          </div>

          {/* Prefect Profile: Joy Wairimu */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={joywairimu}
              alt="Joy Wairimu Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Joy Wairimu</span>
              <span className="text-sm text-gray-200">Deputy Clubs & Societies</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Joy Wairimu</span>
                <span className="text-sm text-gray-600">Deputy Clubs & Societies</span>
            </div>
          </div>

          {/* Prefect Profile: Ian */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={ian}
              alt="Ian Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Ian</span>
              <span className="text-sm text-gray-200">Bell Ringer</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Ian</span>
                <span className="text-sm text-gray-600">Bell Ringer</span>
            </div>
          </div>

          {/* Prefect Profile: Laureen Emily */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={laureenemily}
              alt="Laureen Emily Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Laureen Emily</span>
              <span className="text-sm text-gray-200">Asst. Compound Prefect</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Laureen Emily</span>
                <span className="text-sm text-gray-600">Asst. Compound Prefect</span>
            </div>
          </div>

          {/* Prefect Profile: Adrian Ndung'u */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={adrian}
              alt="Adrian Ndung'u Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Adrian Ndung'u</span>
              <span className="text-sm text-gray-200">Dining Hall Prefect (PRY)</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Adrian Ndung'u</span>
                <span className="text-sm text-gray-600">Dining Hall Prefect (PRY)</span>
            </div>
          </div>

          {/* Prefect Profile: Bakari Kimathi */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={bakarikimathi}
              alt="Bakari Kimathi Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Bakari Kimathi</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 9Y</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Bakari Kimathi</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 9Y</span>
            </div>
          </div>

          {/* Prefect Profile: Gift Wangui */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={giftwangui}
              alt="Gift Wangui Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Gift Wangui</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 9X</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Gift Wangui</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 9X</span>
            </div>
          </div>

          {/* Prefect Profile: Melvin Mugambi */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={melvinmugambi}
              alt="Melvin Mugambi Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Melvin Mugambi</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 8</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Melvin Mugambi</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 8</span>
            </div>
          </div>

          {/* Prefect Profile: Brighton Muriithi */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={brighton}
              alt="Brighton Muriithi Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Brighton Muriithi</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 6Y</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Brighton Muriithi</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 6Y</span>
            </div>
          </div>

          {/* Prefect Profile: Nanta Solitei */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src="./images/prefects/nanta-solitei.JPG"
              alt="Joan Wanja Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Joan Wanja</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 6Y</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Joan Wanja</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 6Y</span>
            </div>
          </div>

          {/* Prefect Profile: Ryan Ngari */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={ryan}
              alt="Ryan Ngari Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Ryan Ngari</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 6Y</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Ryan Ngari</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 6Y</span>
            </div>
          </div>

          {/* Prefect Profile: Ryan Muchiri */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={muchiri}
              alt="Ryan Muchiri Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Ryan Muchiri</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 6X</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Ryan Muchiri</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 6X</span>
            </div>
          </div>

          {/* Prefect Profile: Sandra */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={sandra}
              alt="Sandra Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Sandra</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 6X</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Sandra</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 6X</span>
            </div>
          </div>

          {/* Prefect Profile: Lemuel */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={lemuelnandwadorm}
              alt="Lemuel Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Lemuel</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 5X</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Lemuel</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 5X</span>
            </div>
          </div>

          {/* Prefect Profile: Elizabeth */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={elizabeth}
              alt="Elizabeth Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Elizabeth</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 5Y</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Elizabeth</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 5Y</span>
            </div>
          </div>

          {/* Prefect Profile: Fahiem Njoroge */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={fahiem}
              alt="Fahiem Njoroge Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Fahiem Njoroge</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 5Y</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Fahiem Njoroge</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 5Y</span>
            </div>
          </div>

          {/* Prefect Profile: Prefect 4X (Girl 2) */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={xgirltwo}
              alt="Prefect 4X Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Prefect 4X</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 4x</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Prefect 4X</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 4x</span>
            </div>
          </div>

          {/* Prefect Profile: Prefect 4X (Girl) */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={xgirl}
              alt="Prefect 4X Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Prefect 4X</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 4x</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Prefect 4X</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 4x</span>
            </div>
          </div>

          {/* Prefect Profile: Prefect 4Y (Boy) */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={yboy}
              alt="Prefect 4Y Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Prefect 4Y</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 4Y</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Prefect 4Y</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 4Y</span>
            </div>
          </div>

          {/* Prefect Profile: Prefect 4Y (Girl 2) */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={ygirltwo}
              alt="Prefect 4Y Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Prefect 4Y</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 4Y</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Prefect 4Y</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 4Y</span>
            </div>
          </div>

          {/* Prefect Profile: Prefect 4Y (Girl) */}
          <div className="relative bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-end text-center h-56 overflow-hidden group transform transition-transform duration-300 hover:scale-105 cursor-pointer">
            <img
              src={ygirl}
              alt="Prefect 4Y Prefect profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-blue-400 mb-2 shadow-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-blue-700 bg-opacity-90 text-white py-3 px-2 rounded-b-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center">
              <span className="text-base font-semibold">Prefect 4Y</span>
              <span className="text-sm text-gray-200">Class Prefect Grade 4Y</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 text-gray-800 py-3 px-2 rounded-b-xl transition-opacity duration-300 group-hover:opacity-0 flex flex-col items-center justify-center">
                <span className="text-base font-semibold">Prefect 4Y</span>
                <span className="text-sm text-gray-600">Class Prefect Grade 4Y</span>
            </div>
          </div>
        </div>
      </div>
      {/* End All Prefects Section */}
    </main>
  );
}

export default AboutUsPage;
