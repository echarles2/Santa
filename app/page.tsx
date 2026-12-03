import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <main className="flex flex-col w-full md:px-20 gap-2 mb-10">
        <div className="flex flex-row items-center w-full">
          <Image
            src="/sexy_santagirl.gif"
            alt="sexy"
            width={500}
            height={100}
            className="w-24 md:w-64 h-auto"
            unoptimized
          />
          <p className="bg-green-700 px-2 text-xl rounded-2xl">
            Welcome to my list
          </p>
          <Image
            src="/award.gif"
            alt="award"
            width={500}
            height={100}
            className="w-24 md:w-64 h-auto ml-auto"
            unoptimized
          />
        </div>
        <div className="flex flex-row items-center justify-end w-full">
          <p className="bg-green-700 px-2 text-xl mx-5 md:mx-0 rounded-2xl">
            Follow the RED text boxes to find what I want. if they have a link
            they will be clickable
          </p>
          <Image
            src="/santa_list.gif"
            alt="santa"
            width={500}
            height={100}
            className="w-24 md:w-64 h-auto mr-30"
            unoptimized
          />
        </div>
        <div className="flex flex-row">
          <div className="bg-red-800 flex flex-row items-center self-start rounded-2xl p-2">
            <Image
              src="/Babies.jpg"
              alt="santa"
              width={500}
              height={100}
              className="w-24 md:w-64 h-auto rounded-2xl"
            />
            <a
              href="https://www.amazon.ca/s?k=plastic+babies&crid=10W5X34KG9MQP&sprefix=plastic+bab%2Caps%2C425&ref=nb_sb_noss_2"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 text-xl mx-5 md:mx-0"
            >
              I want small plastic babies(you can click)
            </a>
          </div>
          <Image
            src="/evil.gif"
            alt="santa"
            width={500}
            height={100}
            className="hidden lg:block w-24 md:w-64 h-65 rounded-2xl self-end ml-auto"
            unoptimized
          />
        </div>
        <div className="flex flex-row justify-center w-full ">
          <Image
            src="/bounce.gif"
            alt="santa"
            width={500}
            height={100}
            className="w-24 md:w-64 h-30 self-center mr-20"
            unoptimized
          />
          <Image
            src="/become_him.gif"
            alt="santa"
            width={500}
            height={100}
            className="w-24 md:w-64 h-60 self-end"
            unoptimized
          />
          <Image
            src="/shapeshifter.gif"
            alt="santa"
            width={500}
            height={100}
            className="w-24 md:w-64 h-auto self-start"
            unoptimized
          />
        </div>
        <div className="flex flex-row items-center justify-start rounded-2xl p-2">
          <p className="bg-green-700 px-2 py-2 text-xl rounded-2xl">
            WOW this place is kinda scary.
          </p>
          <Image
            src="/blunta.gif"
            alt="santa"
            width={500}
            height={100}
            className="w-24 md:w-64 h-auto self-start"
            unoptimized
          />
          <p className="bg-green-700 px-2 py-2 text-xl rounded-2xl">
            Evil Ass Blunt Santa?!?!
          </p>
        </div>

        <div className="bg-red-800 flex flex-row items-center self-end rounded-2xl p-2">
          <Image
            src="/primos.png"
            alt="santa"
            width={500}
            height={100}
            className="hidden lg:block w-24 md:w-64 h-auto self-start"
          />
          <a
            href="https://grantparkshoppingcentre.com/stores/primos-collectibles"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2 py-2 text-xl rounded-2xl self-start max-w-sm"
          >
            Yes it is me. To complete my quest the you MUST go to a place such
            as Primos Eats in the Grant Park mall(Or other places you know) and
            purchase a fascinating drink that you would not find
            elsewhere.(clickable)
          </a>
          <Image
            src="/blunta.gif"
            alt="santa"
            width={500}
            height={100}
            className="hidden lg:block w-24 md:w-64 h-auto self-start"
            unoptimized
          />
          <div className="flex flex-col">
            <div className=" lg:hidden">
              <Image
                src="/blunta.gif"
                alt="santa"
                width={500}
                height={100}
                className="w-lg md:64 h-auto self-start"
                unoptimized
              />
              <Image
                src="/primos.png"
                alt="santa"
                width={500}
                height={100}
                className="w-lg md:64 h-auto"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-1 justify-center">
          <Image
            src="/super_evil.gif"
            alt="santa"
            width={500}
            height={100}
            className="w-full md:w-full h-60 self-end"
            unoptimized
          />
        </div>
        <div className="flex flex-row items-center justify-center rounded-2xl p-2 my-6">
          <p className="bg-green-700 px-2 py-2 ml-30 text-xl rounded-2xl">
            WHAT THE FUCK IS THAT
          </p>
        </div>
        <div className="flex flex-row">
          <div className="bg-red-800 flex flex-row items-center self-start rounded-2xl p-2">
            <Image
              src="/blunta.gif"
              alt="santa"
              width={500}
              height={100}
              className=" w-24 md:w-64 h-auto self-start"
              unoptimized
            />
            <a
              href="https://www.leevalley.com/en-ca/shop/tools/supplies/wood/118617-purpleheart-wood-blanks"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-2 text-xl rounded-2xl self-start max-w-sm"
            >
              That is what will happen if you dont also go to Lee Valley Tools
              and purchase Purpleheart Wood Blanks. I will carve one into a sick
              fucking pipe ok. (Clickable)
            </a>
          </div>
          <Image
            src="/mistletoe.gif"
            alt="santa"
            width={500}
            height={100}
            className="hidden lg:block w-24 md:w-64 h-auto ml-auto mr-30"
            unoptimized
          />
        </div>
        <Image
          src="/banner.gif"
          alt="santa"
          width={500}
          height={100}
          className=" w-auto h-auto"
          unoptimized
        />
        <div className="flex flex-row items-center justify-start rounded-2xl p-2 my-6">
          <p className="bg-green-700 px-2 py-2 ml-30 text-xl rounded-2xl">
            Thanks Blunta, now I have learned the meaning of christmas
          </p>
          <div className="bg-red-800 flex flex-row items-center ml-auto rounded-2xl p-2">
            <a
              href="https://www.leevalley.com/en-ca/shop/tools/supplies/wood/118617-purpleheart-wood-blanks"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-2 text-xl rounded-2xl self-start"
            >
              Yeah no problem man, CANDY good too. if you dont wanna drive
              around and shit. I really am cool with whatever.
              <br />
              <br />
              hey, as a present... scroll down really far if you wanna see some
              cool sex things. im just fucking cool like that
            </a>
            <Image
              src="/blunta.gif"
              alt="santa"
              width={500}
              height={100}
              className=" w-24 md:w-64 h-auto self-start"
              unoptimized
            />
          </div>
        </div>
        <div className="flex flex-col md:flex-row flex-wrap: wrap justify-center items-center mt-500">
          <Image
            src="/boobs.gif"
            alt="santa"
            width={500}
            height={100}
            className=" w-64 h-auto "
            unoptimized
          />
          <Image
            src="/boop.gif"
            alt="santa"
            width={500}
            height={100}
            className=" w-64 h-auto "
            unoptimized
          />
          <Image
            src="/buff_mistletoe.gif"
            alt="santa"
            width={500}
            height={100}
            className=" w-64 h-auto "
            unoptimized
          />
          <Image
            src="/sexy_spin.gif"
            alt="santa"
            width={500}
            height={100}
            className=" w-64 h-auto "
            unoptimized
          />
          <Image
            src="/santa_strip.gif"
            alt="santa"
            width={500}
            height={100}
            className=" w-64 h-auto "
            unoptimized
          />
          <Image
            src="/blowie.gif"
            alt="santa"
            width={500}
            height={100}
            className=" w-64 h-auto"
            unoptimized
          />
        </div>
        <div className="bg-green-700 flex flex-row items-center self-center rounded-2xl p-2">
          <p className="px-2 py-2 text-xl rounded-2xl text-center max-w-sm">
            YAH HAH HAH MERRY BLUNTMAS
          </p>
          <Image
            src="/blunta.gif"
            alt="santa"
            width={500}
            height={100}
            className=" w-24 md:w-64 h-auto self-start"
            unoptimized
          />
        </div>
      </main>
    </div>
  );
}
