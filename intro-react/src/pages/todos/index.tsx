import { PiMoonBold } from 'react-icons/pi';

export default function TodosPage() {
  return (
    <>
      <div className='relative'>
        {/* Header Image */}
        <div className='bg-[url(/images/header.png)] h-50 bg-center'>
          <div className='bg-linear-to-t from-[#5596FF] to-[#AC2DEB] h-50 opacity-50'></div>
        </div>
        <div className='absolute top-12 px-6 w-full'>
          {/* Header Title */}
          <div className='flex items-center justify-between'>
            <h1 className='text-[40px] tracking-widest text-white font-bold'>
              TODO
            </h1>
            <PiMoonBold className='text-4xl text-white' />
          </div>

          <div className='card w-81.75 bg-base-100 card-xs shadow-sm mt-10'>
            <div className='py-3.5 px-5 flex items-center gap-3'>
              <input type="radio" name="radio-3" className="radio radio-neutral"/>
              <input type="text" className="input border-none focus:ring-0 focus:outline-none" placeholder="Which browser do you use" list="browsers" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
