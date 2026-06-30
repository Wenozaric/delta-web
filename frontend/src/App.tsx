import './style.css'
import { Header } from './components/header' 
import { useLenis } from 'lenis/react'


function App() {

	const lenis = useLenis()

	return (
		<div className='h-[200vh] w-full relative bg-slate-900'>
			<div
				style={{ backgroundImage: "url('/images/bg.jpg')" }}
				className='fixed inset-0 bg-cover bg-center custom-zoom-animation'
			></div>

			<div className='fixed inset-0 bg-black/50 z-10'></div>

			<div className='flex items-center flex-col'>
				<Header />
				<div className='relative z-20 flex items-center justify-center h-screen flex-col'>
					<h1 className='text-white text-7xl font-bold tracking-wide'>
						Стань лучше.
					</h1>
					<div>
						<span className='text-white text-7xl font-bold tracking-wide'>
							Побеждай с{' '}
						</span>
						<span className='text-red-600 text-7xl font-bold tracking-wide'>
							delta bedrock.
						</span>
					</div>
					<p className='text-gray-400 text-lg font-semibold max-w-170 text-center mt-5'>
						Полный контроль над каждым движением. Вдохните инновации в свои
						сессии, забудьте про задержки и доминируйте на сервере с первых
						секунд.
					</p>
					<div className='mt-5 flex gap-5'>
						<button className='bg-red-700 text-white font-semibold p-3 px-7 rounded-4xl text-xl hover:bg-red-900 transition-all duration-300' onClick={() => lenis?.scrollTo('#prices')}>
							Создать аккаунт
						</button>
						<button className='border border-white/10 bg-white/20 hover:border-white/10 transition-all duration-300 hover:bg-white/30 cursor-pointer  font-semibold p-3 px-7 rounded-4xl text-xl text-[#918789] hover:text-white'>
							Документация
						</button>
					</div>
				</div>

				<div className='flex w-full h-30 border border-x-0 border-red-600 relative '></div>
				<div id='prices' className='relative z-20 flex items-center justify-center h-screen text-white text-3xl'>
					<h2>Этот текст плывет поверх зафиксированного фона!</h2>
				</div>
			</div>
		</div>
	)
}


export default App
