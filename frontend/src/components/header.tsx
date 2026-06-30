import { Flame, Wallet, BookOpenText, Users } from 'lucide-react'

export const Header = () => {
	return (
		<div className='flex items-center bg-red-200/25 backdrop-blur-md border border-white/30 min-h-4 absolute m-5 rounded-4xl p-2 pl-3 pr-3 box-content gap-2 pointer-events-auto z-50'>
			<div className='flex flex-row pr-8'>
				<Flame color='#de1843'></Flame>
				<span className='text-mg text-white font-bold flex flex-row ml-2 cursor-pointer'>
					delta
				</span>
			</div>
			<div className='group flex flex-row items-center border border-transparent hover:border-white/30 transition-all duration-300 p-2 px-3 hover:bg-white/10 relative z-30 cursor-pointer outline-none focus:outline-none rounded-2xl text-[#877276] hover:text-white'>
				<Wallet
					size={20}
					className='text-[#877276] group-hover:text-white transition-colors duration-300'
				/>

				<span className='text-sm font-bold flex flex-row ml-2'>Тарифы</span>
			</div>

			<div className='group flex flex-row items-center border border-transparent hover:border-white/30 transition-all duration-300 p-2 px-3 hover:bg-white/10 relative z-30 cursor-pointer outline-none focus:outline-none rounded-2xl text-[#877276] hover:text-white'>
				<BookOpenText
					size={20}
					className='text-[#877276] group-hover:text-white transition-colors duration-300'
				/>

				<span className='text-sm font-bold flex flex-row ml-2 '>
					Документация
				</span>
			</div>

			<div className='group flex flex-row items-center border border-transparent hover:border-white/30 transition-all duration-300 p-2 px-3 hover:bg-white/10 relative z-30 cursor-pointer outline-none focus:outline-none rounded-2xl text-[#877276] hover:text-white'>
				<Users
					size={20}
					className='text-[#877276] group-hover:text-white transition-colors duration-300'
				/>

				<span className='text-sm font-bold flex flex-row ml-2 '>О нас</span>
			</div>
		</div>
	)
}
