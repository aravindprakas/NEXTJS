// components/DashboardUsers.tsx
const users = [
  { id: 1, name: "Aravind G", email: "aravind@mail.com", role: "Admin" },
  { id: 2, name: "Rahul K", email: "rahul@mail.com", role: "Editor" },
  { id: 3, name: "Sneha P", email: "sneha@mail.com", role: "Viewer" },
  { id: 4, name: "Vikram S", email: "vikram@mail.com", role: "Viewer" },
];

export default function DashboardUsers() {
  return (
    <div className="rounded-xl border border-white/10 bg-black p-6">
      <h2 className="mb-4 text-sm font-semibold text-white">
        Users
      </h2>

      <div className="space-y-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between rounded-lg bg-white/5 px-4 py-3"
          >
            <div>
              <p className="text-sm font-medium text-white">
                {user.name}
              </p>
              <p className="text-xs text-white/60">
                {user.email}
              </p>
            </div>

            <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">
              {user.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
