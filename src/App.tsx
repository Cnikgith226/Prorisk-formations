import { Routes, Route, Navigate } from 'react-router'
import Layout from '@/components/Layout'
import { AuthProvider } from '@/context/AuthContext'
import { AccessProvider } from '@/context/AccessContext'
import { Toaster } from '@/components/ui/sonner'
import AdminRoute from '@/components/admin/AdminRoute'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import AdminLayout from '@/pages/admin/AdminLayout'
import AdminDashboard from '@/pages/admin/AdminDashboard'
import AdminUsers from '@/pages/admin/AdminUsers'
import AdminFormations from '@/pages/admin/AdminFormations'
import AdminArticles from '@/pages/admin/AdminArticles'
import AdminSystem from '@/pages/admin/AdminSystem'
import Home from '@/pages/Home'
import Formations from '@/pages/Formations'
import Thematique from '@/pages/Thematique'
import APropos from '@/pages/APropos'
import Ressources from '@/pages/Ressources'
import ArticleDetail from '@/pages/ressources/ArticleDetail'
import Contact from '@/pages/Contact'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import Dashboard from '@/pages/Dashboard'
import Parcours from '@/pages/Parcours'
import Qcm from '@/pages/Qcm'
import Attestation from '@/pages/Attestation'
import MentionsLegales from '@/pages/MentionsLegales'
import Cgv from '@/pages/Cgv'
import Confidentialite from '@/pages/Confidentialite'
import Pricing from '@/pages/Pricing'
import Success from '@/pages/Success'
import Cancel from '@/pages/Cancel'

export default function App() {
  return (
    <AuthProvider>
      <AccessProvider>
        <Routes>
        {/* Routes admin — layout dédié, protégées par AdminRoute */}
        <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="utilisateurs" element={<AdminUsers />} />
          <Route path="formations" element={<AdminFormations />} />
          <Route path="articles" element={<AdminArticles />} />
          <Route path="systeme" element={<AdminSystem />} />
        </Route>

        {/* Routes publiques — layout principal */}
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="formations" element={<Formations />} />
          <Route path="thematiques/:slug" element={<Thematique />} />
          <Route path="a-propos" element={<APropos />} />
          <Route path="ressources" element={<Ressources />} />
          <Route path="ressources/:slug" element={<ArticleDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="parcours/:formationId" element={<ProtectedRoute><Parcours /></ProtectedRoute>} />
          <Route path="parcours/:formationId/qcm" element={<ProtectedRoute><Qcm /></ProtectedRoute>} />
          <Route path="attestation/:formationId" element={<ProtectedRoute><Attestation /></ProtectedRoute>} />
          <Route path="mentions-legales" element={<MentionsLegales />} />
          <Route path="cgv" element={<Cgv />} />
          <Route path="confidentialite" element={<Confidentialite />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="tarifs" element={<Navigate to="/pricing" replace />} />
          <Route path="success" element={<Success />} />
          <Route path="cancel" element={<Cancel />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
      </AccessProvider>
      <Toaster />
    </AuthProvider>
  )
}
