import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

export default function AdminFormations() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="space-y-6"
    >
      <div>
        <h1 className="font-display text-2xl font-bold text-ivory-50">Formations</h1>
        <p className="mt-1 text-sm text-ivory-500">Gestion des formations et des slides</p>
      </div>
      <Card className="bg-night-900 border-night-700">
        <CardContent className="flex flex-col items-center justify-center py-16">
          <BookOpen className="h-12 w-12 text-ivory-600" />
          <p className="mt-4 text-lg font-medium text-ivory-300">À venir</p>
          <p className="mt-1 text-sm text-ivory-500">Cette section sera disponible dans une prochaine mise à jour</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
