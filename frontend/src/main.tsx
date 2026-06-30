import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.tsx'
import ReactLenis from 'lenis/react'

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<ReactLenis root>
			<BrowserRouter>
				<Routes>
					<Route path='/' element={<App />}></Route>
				</Routes>
			</BrowserRouter>
		</ReactLenis>
	</StrictMode>,
)
