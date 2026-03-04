import AccountForm from './account-form'
import { createClient } from '../../../lib/superbase/server'

export default async function Account() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  return <AccountForm user={user} />
}