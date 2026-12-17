import ErrorState from '@/shared/components/ErrorState';
import Skeleton from '@/shared/components/Skeleton';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useProfile } from '../hooks/useProfile';
import ProfileForm from '../components/ProfileForm';

export default function ProfilePage() {
  const { isDemoUser } = useAuth();
  const { data: profile, isLoading, isError, error, refetch } = useProfile();

  if (isError) return <ErrorState error={error} onRetry={refetch} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">My profile</h1>
        <p className="text-sm text-slate-500">
          {isDemoUser ? 'Demo account stored in this browser.' : 'Loaded from DummyJSON GET /users/:id. Edits call PUT /users/:id (simulated) and are saved locally.'}
        </p>
      </div>
      <div className="card p-6">
        {isLoading ? (
          <div className="space-y-4"><Skeleton className="h-10 w-full" /><Skeleton className="h-10 w-full" /><Skeleton className="h-10 w-2/3" /></div>
        ) : (
          <>
            <div className="mb-6 flex items-center gap-4">
              {profile?.image ? <img src={profile.image} alt="" className="h-16 w-16 rounded-full bg-brand-100 object-cover" /> : <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-600 text-2xl font-bold text-white">{profile?.firstName?.[0]}</span>}
              <div>
                <p className="text-lg font-bold">{profile?.firstName} {profile?.lastName}</p>
                <p className="text-sm text-slate-500">@{profile?.username}</p>
              </div>
            </div>
            <ProfileForm profile={profile} />
          </>
        )}
      </div>
      {profile?.company && (
        <div className="card p-6 text-sm">
          <h2 className="mb-3 font-bold">Account details</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div><dt className="text-slate-400">Company</dt><dd className="font-medium">{profile.company.name}</dd></div>
            <div><dt className="text-slate-400">Role</dt><dd className="font-medium">{profile.company.title}</dd></div>
            <div><dt className="text-slate-400">Location</dt><dd className="font-medium">{profile.address?.city}, {profile.address?.country}</dd></div>
            <div><dt className="text-slate-400">Age</dt><dd className="font-medium">{profile.age}</dd></div>
          </dl>
        </div>
      )}
    </div>
  );
}
