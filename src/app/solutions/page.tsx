import Pageheader from '@/components/sections/solutions/Pageheader'
import Services from '@/components/sections/solutions/Services'
import Integrations from '@/components/sections/solutions/Integrations'
import Process from '@/components/sections/solutions/Process'

export default function SolutionsPage() {
  return (
    <>
      <Pageheader />
      <Services />
      <Integrations />
      <Process />
    </>
  )
}