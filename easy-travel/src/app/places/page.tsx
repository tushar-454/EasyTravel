import banner from '@/assets/banner.jpg';
import SearchDestination from '@/components/banner/SearchDestination';
import Container from '@/components/shared/Container';
import Image from 'next/image';

const places = () => {
  return (
    <section>
      <Container>
        <div className='my-10 flex flex-col-reverse items-center justify-between gap-20 md:flex-row'>
          <div className='w-full space-y-16 md:w-1/2'>
            <h1 className='text-5xl font-bold leading-[4rem]'>
              Visit Our <br /> Countries All <br /> Beautiful Places
            </h1>
            <SearchDestination />
          </div>
          <div className='grid w-full grid-cols-2 gap-2 gap-y-8 md:w-1/2'>
            <div
              style={{
                gridColumn: '1/-1',
                width: '100px',
                justifySelf: 'center',
              }}
            >
              <Image
                src={banner}
                width={320}
                height={320}
                alt='header image'
                loading='lazy'
                placeholder='blur'
                className='rounded-lg object-cover'
              />
            </div>
            <div>
              <Image
                src={banner}
                width={320}
                height={320}
                alt='header image'
                loading='lazy'
                placeholder='blur'
                className='rounded-lg object-cover'
              />
            </div>
            <div className='w-[140px] self-center justify-self-center'>
              <Image
                src={banner}
                width={320}
                height={320}
                alt='header image'
                loading='lazy'
                placeholder='blur'
                className='rounded-lg object-cover'
              />
            </div>
            <div
              style={{
                gridColumn: '1/-1',
                width: '120px',
                justifySelf: 'center',
              }}
            >
              <Image
                src={banner}
                width={320}
                height={320}
                alt='header image'
                loading='lazy'
                placeholder='blur'
                className='rounded-lg object-cover'
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default places;
