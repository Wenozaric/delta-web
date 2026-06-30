import './style.css'
import { Header } from './components/header'
import { useLenis } from 'lenis/react'
import {
	Users,
	Play,
	RefreshCw,
	Flame,
	MessageSquare,
	Send,
} from 'lucide-react'

function App() {
	const lenis = useLenis()

	return (
		<div className='h-auto w-full relative bg-slate-900'>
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
						<button
							className='bg-red-700 text-white font-semibold p-3 px-7 rounded-4xl text-xl hover:bg-red-800 transition-all duration-300'
							onClick={() => lenis?.scrollTo('#prices')}
						>
							Создать аккаунт
						</button>
						<button className='border border-white/10 bg-white/20 hover:border-white/10 transition-all duration-300 hover:bg-white/30 cursor-pointer  font-semibold p-3 px-7 rounded-4xl text-xl text-[#918789] hover:text-white'>
							Документация
						</button>
					</div>
				</div>

				<div className='flex items-center justify-center w-full h-35 border border-x-0 bg-red-600/20 border-red-600/40 relative text-red-500 font-extrabold z-20 gap-12'>
					<div className='flex flex-col items-center'>
						<div className='text-5xl font-extrabold text-red-500 mb-2'>1000+</div>
						<div className='flex flex-row items-center gap-1 text-lg text-[#877276]'>
							<Users size={24} />
							<span>Пользователей</span>
						</div>
					</div>
					<div className='flex flex-col items-center'>
						<div className='text-5xl font-extrabold text-red-500 mb-2'>10000+</div>
						<div className='flex flex-row items-center gap-1 text-lg text-[#877276]'>
							<Play size={24} />
							<span>Запусков</span>
						</div>
					</div>
					<div className='flex flex-col items-center'>
						<div className='text-5xl font-extrabold text-red-500 mb-2'>17</div>
						<div className='flex flex-row items-center gap-1 text-lg text-[#877276]'>
							<RefreshCw size={24} />
							<span>Обновлений</span>
						</div>
					</div>
				</div>
				<div
					id='prices'
					className='w-full flex items-center justify-center py-20 px-4 relative z-20 flex-col'
				>
					<div className='text-center'>
						<div className='text-white text-5xl font-semibold'>Товары</div>
						<div className='text-[#877276] w-100 font-bold mt-7'>
							Покупай тарифный план и получите мгновенный доступ ко всем
							функциям и обновлениям.
						</div>
					</div>
					<div
						id='prices'
						className='w-full flex items-center justify-center py-20 px-4 relative z-20'
					>
						<div className='flex flex-col md:flex-row gap-6 items-center justify-center w-full max-w-6xl'>
							<div className='w-full max-w-85 aspect-square bg-linear-to-br from-red-500/20 via-red-950/5 to-transparent bg-white/5 backdrop-blur-md border border-white/10 rounded-4xl p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:border-red-500/40 hover:scale-[1.02] shadow-xl group cursor-pointer'>
								<div className='absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 opacity-[0.03] group-hover:opacity-[0.06]'>
									<Flame className='w-48 h-48 text-white stroke-[1.2]' />
								</div>

								<div className='relative z-10'>
									<span className='text-[10px] font-black uppercase tracking-widest text-white/40 block mb-2'>
										Тариф 30 дней
									</span>
									<h3 className='text-2xl font-bold text-white tracking-wide mb-3'>
										Delta 30 дней
									</h3>
									<p className='text-sm text-white/60 leading-relaxed font-medium max-w-65'>
										Вы получаете доступ к всему функционалу клиента Delta
										Bedrock на месяц.
									</p>
								</div>

								<div className='relative z-10'>
									<span className='text-2xl font-black tracking-tight text-[#ff3344] drop-shadow-[0_0_8px_rgba(255,51,68,0.3)]'>
										399 ₽
									</span>
								</div>
							</div>

							<div className='w-full max-w-85 aspect-square bg-linear-to-br from-red-600/30 via-red-950/5 to-transparent bg-white/5 backdrop-blur-md border border-red-500/30 rounded-4xl p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:border-red-500/60 hover:scale-[1.02] shadow-2xl shadow-red-950/40 group cursor-pointer'>
								<div className='absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 opacity-[0.04] group-hover:opacity-[0.08]'>
									<Flame className='w-48 h-48 text-white stroke-[1.2]' />
								</div>

								<div className='relative z-10'>
									<span className='text-[10px] font-black uppercase tracking-widest text-red-400 block mb-2'>
										Тариф 90 дней
									</span>
									<h3 className='text-2xl font-bold text-white tracking-wide mb-3'>
										Delta 90 дней
									</h3>
									<p className='text-sm text-white/60 leading-relaxed font-medium max-w-65'>
										Полностью функциональный клиент Delta Bedrock на 3 месяца.
										Дешевле чем покупать каждый месяц.
									</p>
								</div>

								<div className='relative z-10'>
									<span className='text-2xl font-black tracking-tight text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.4)]'>
										999 ₽
									</span>
								</div>
							</div>

							<div className='w-full max-w-85 aspect-square bg-linear-to-br from-rose-600/35 via-red-950/10 to-transparent bg-white/5 backdrop-blur-md border border-red-600/40 rounded-4xl p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:border-red-400/50 hover:scale-[1.02] shadow-2xl shadow-red-900/30 group cursor-pointer'>
								<div className='absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 opacity-[0.05] group-hover:opacity-[0.11]'>
									<Flame className='w-48 h-48 text-white stroke-[1.2]' />
								</div>

								<div className='relative z-10'>
									<span className='text-[10px] font-black uppercase tracking-widest text-rose-400 block mb-2 animate-pulse'>
										Тариф год
									</span>
									<h3 className='text-2xl font-bold text-white tracking-wide mb-3'>
										Delta 365 дней
									</h3>
									<p className='text-sm text-white/60 leading-relaxed font-medium max-w-65'>
										Один платёж и годовой доступ к клиенту без подписок.
									</p>
								</div>

								<div className='relative z-10'>
									<span className='text-2xl font-black tracking-tight text-[#ff3344] drop-shadow-[0_0_12px_rgba(255,51,68,0.5)]'>
										2499 ₽
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
				<footer className='w-full bg-[#0a0a0d] text-white pt-16 pb-8 px-6 border-t border-white/5 relative z-20'>
					<div className='max-w-6xl mx-auto w-full flex flex-col md:flex-row justify-between gap-10 md:gap-4 mb-12'>
						<div className='flex flex-col max-w-xs'>
							<div className='flex items-center gap-2 mb-4'>
								<Flame className='w-6 h-6 text-red-600 fill-red-600/20' />
								<span className='text-xl font-bold tracking-wide'>delta bedrock</span>
							</div>
							<p className='text-sm text-[#877276] mb-6 leading-relaxed'>
								Клиент, с которым ты неостановим.
							</p>
							<div className='flex gap-3'>
								<a
									href='#'
									className='p-2.5 bg-white/5 border border-white/5 hover:border-red-600/40 rounded-xl text-[#877276] hover:text-white hover:bg-red-950/20 transition-all duration-300'
								>
									<MessageSquare size={18} />
								</a>
								<a
									href='#'
									className='p-2.5 bg-white/5 border border-white/5 hover:border-red-600/40 rounded-xl text-[#877276] hover:text-white hover:bg-red-950/20 transition-all duration-300'
								>
									<Send size={18} />
								</a>
							</div>
						</div>

						<div className='flex flex-col gap-3'>
							<h4 className='text-xs font-black uppercase tracking-widest text-white/40 mb-1'>
								Платформа
							</h4>
							<a
								href='#'
								className='text-sm font-semibold text-[#877276] hover:text-red-400 transition-colors duration-200'
							>
								Создать аккаунт
							</a>

							<a
								href='#'
								className='text-sm font-semibold text-[#877276] hover:text-red-400 transition-colors duration-200'
							>
								Аккаунт
							</a>
						</div>

						<div className='flex flex-col gap-3'>
							<h4 className='text-xs font-black uppercase tracking-widest text-white/40 mb-1'>
								Навигация
							</h4>
							<a
								href='#'
								className='text-sm font-semibold text-[#877276] hover:text-red-400 transition-colors duration-200'
							>
								О нас
							</a>
							<a
								href='#'
								className='text-sm font-semibold text-[#877276] hover:text-red-400 transition-colors duration-200'
							>
								Тарифные планы
							</a>
						</div>

						<div className='flex flex-col gap-3'>
							<h4 className='text-xs font-black uppercase tracking-widest text-white/40 mb-1'>
								Документы
							</h4>
							<a
								href='#'
								className='text-sm font-semibold text-[#877276] hover:text-red-400 transition-colors duration-200'
							>
								Политика конфиденциальности
							</a>
							<a
								href='#'
								className='text-sm font-semibold text-[#877276] hover:text-red-400 transition-colors duration-200'
							>
								Условия пользования
							</a>

							<a
								href='#'
								className='text-sm font-semibold text-[#877276] hover:text-red-400 transition-colors duration-200'
							>
								Обработка данных
							</a>
						</div>
					</div>

					<div className='max-w-6xl mx-auto w-full pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#877276] font-medium'>
						<div>© 2026 delta. Все права защищены.</div>
						<div className='hover:text-white transition-colors duration-200 cursor-pointer'>
							будущий url
						</div>
					</div>
				</footer>
			</div>
		</div>
	)
}

export default App
