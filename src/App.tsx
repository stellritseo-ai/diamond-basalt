import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { GeoGuard } from './components/GeoGuard'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { LegacyHomePage } from './pages/LegacyHomePage'
import { BasaltRebarPage } from './pages/BasaltRebarPage'
import { ProductListPage } from './pages/ProductListPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { FaqsPage } from './pages/FaqsPage'
import { TechnicalInfoPage } from './pages/TechnicalInfoPage'
import { BasaltApplicationsPage } from './pages/BasaltApplicationsPage'
import { BasaltAciCodesPage } from './pages/BasaltAciCodesPage'
import { MoreInfoPage } from './pages/MoreInfoPage'
import { ContactPage } from './pages/ContactPage'
import { RequestQuotePage } from './pages/RequestQuotePage'
import { ClientListPage } from './pages/ClientListPage'
import { AccountPage } from './pages/AccountPage'
import { TermsPage } from './pages/TermsPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { SearchPage } from './pages/SearchPage'

export function App() {
  return (
    <GeoGuard>
      <BrowserRouter>
        <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/home-dev" element={<HomePage />} />
          <Route path="/40-2" element={<LegacyHomePage />} />
          <Route path="/basalt-rebar" element={<BasaltRebarPage />} />
          <Route path="/basalt-product-list" element={<ProductListPage />} />
          <Route path="/project/:slug" element={<ProductDetailPage />} />
          <Route path="/faqs" element={<FaqsPage />} />
          <Route path="/technical-info" element={<TechnicalInfoPage />} />
          <Route path="/basalt-applications" element={<BasaltApplicationsPage />} />
          <Route path="/basalt-rebar-aci-codes" element={<BasaltAciCodesPage />} />
          <Route path="/more-info" element={<MoreInfoPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/request-quote" element={<RequestQuotePage />} />
          <Route path="/client-list" element={<ClientListPage />} />
          <Route path="/my-account" element={<AccountPage />} />
          <Route path="/shop" element={<Navigate to="/basalt-product-list" replace />} />
          <Route path="/cart" element={<Navigate to="/contact" replace />} />
          <Route path="/checkout" element={<Navigate to="/contact" replace />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
        </Routes>
      </BrowserRouter>
    </GeoGuard>
  )
}

export default App
