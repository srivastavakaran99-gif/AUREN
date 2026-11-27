// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { createUser, deleteUser, fetchAllUsers, updateUser } from "../../redux/slices/adminSlice";

//   const UserManagement = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const {user} = useSelector((state)=> state.auth);
//   const {users, loading,error}= useSelector((state)=> state.admin);

//   useEffect(()=>{
//     if(user && user.role !== "admin"){
//       navigate("/");
//     }
//   },[user,navigate]);

//   useEffect(()=>{
//     if(user && user.role === "admin"){
//       dispatch(fetchAllUsers())
//     }
//   },[dispatch,user])

//   const [formData, setFromData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "customer", //Default role
//   });

//   const handleChange = (e) => {
//     setFromData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(createUser(formData))
//     setFromData({
//       name: "",
//       email: "",
//       password: "",
//       role: "customer",
//     });
//   };

//   const handleRoleChange = (userId, newRole) => {
//     dispatch(updateUser({id: userId,role:newRole}));
//   };

//   const handleDeleteUser =(userId)=>{
//     if(window.confirm("Are you sure you want to delete this user?")){
//       dispatch(deleteUser(userId))
//     }
//   }
//   return (
//     <div className="max-w-7xl mx-auto p-6 ">
//       <h2 className="text-2xl font-bold mb-4">User Managemnet</h2>
//       {loading && <p>Loading...</p>}
//       {error && <p>Error: {error}</p>}
//       {/* Add New User Form */}
//       <div className="p-6 rounded-lg mb-6 ">
//         <h3 className="text-lg font-bold mb-4">Add New USer</h3>
//         <form onSubmit={handleSubmit}>
//           <div className="mb-4">
//             <label className="block text-gray-700">Name</label>
//             <input
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               className="w-full p-2 border rounded "
//               required
//             />
//           </div>
//           <div className="mb-4">
//             <label className="block text-gray-700">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full p-2 border rounded"
//               required
//             />
//           </div>
//           <div className="mb-4">
//             <label className="block text-gray-700">Password</label>
//             <input
//               type="password"
//               name="password"
//               autoComplete="off"
//               value={formData.password}
//               onChange={handleChange}
//               className="w-full p-2 border rounded "
//               required
//             />
//           </div>
//           <div className="mb-4">
//             <label className="block text-gray-700">Role</label>
//             <select
//               name="role"
//               value={formData.role}
//               onChange={handleChange}
//               className="w-full p-2 border rounded"
//             >
//               <option value="customer">Customer</option>
//               <option value="admin">Admin</option>
//             </select>
//           </div>
//           <button
//             type="submit"
//             className="bg-green-500 tex-white py-2 px-2 rounded hover:bg-green-600"
//           >
//             Add User
//           </button>
//         </form>
//       </div>
//       {/* User List Managment  */}
//       <div className="overflow-x-auto shadow-md sm:rounded-lg">
//         <table className="min-w-full text-left text-gray-500">
//           <thead className="bg-gray-100 text-xs uppercase text-gray-700">
//             <tr>
//               <th className="py-3 px-4"> Name</th>
//               <th className="py-3 px-4">Email</th>
//               <th className="py-3 px-4">Role</th>
//               <th className="py-3 px-4">Action</th>
//             </tr>
//           </thead>
//           {users.map((user) => (
//             <tr key={user._id} className="border-b hover:bg-gray-50">
//               <td
//                 className="p-4 font-medium text-gray-900
//                whitespace-nowrap"
//               >
//                 {user.name}
//               </td>
//               <td className="p-4">{user.email}</td>
//               <td className="p-4">
//                 <select
//                   value={user.role}
//                   onChange={(e) => handleRoleChange(user._id, e.target.value)}
//                   className="p-2 border rounded"
//                 >
//                   <option value="customer">Customer</option>
//                   <option value="admin">Admin</option>
//                 </select>
//               </td>
//               <td className="p-4">
//                 <button onClick={()=> handleDeleteUser(user._id)} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Delete</button>
//               </td>
//             </tr>
//           ))}
//         </table>
//       </div>
//     </div>
//   );
// };

// export default UserManagement;
import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
createUser,
deleteUser,
fetchAllUsers,
updateUser,
} from "../../redux/slices/adminSlice";

import {
FiUsers,
FiUserPlus,
FiMail,
FiLock,
FiShield,
FiUser,
FiTrash2,
FiCheck,
FiChevronDown,
FiSearch,
FiRefreshCw,
FiAlertCircle,
FiX,
} from "react-icons/fi";

const roleOptions = [
{
value: "customer",
label: "Customer",
description: "Regular shopping account",
icon: FiUser,
color: "text-blue-600",
iconBg: "bg-blue-50",
},
{
value: "admin",
label: "Admin",
description: "Full store management access",
icon: FiShield,
color: "text-violet-600",
iconBg: "bg-violet-50",
},
];

const CustomRoleSelect = ({
value,
onChange,
disabled = false,
compact = false,
}) => {
const [isOpen, setIsOpen] = useState(false);
const dropdownRef = useRef(null);

const selectedOption =
roleOptions.find((option) => option.value === value) ||
roleOptions[0];

useEffect(() => {
const handleOutsideClick = (event) => {
if (
dropdownRef.current &&
!dropdownRef.current.contains(event.target)
) {
setIsOpen(false);
}
};


const handleEscape = (event) => {
  if (event.key === "Escape") {
    setIsOpen(false);
  }
};

document.addEventListener("mousedown", handleOutsideClick);
document.addEventListener("keydown", handleEscape);

return () => {
  document.removeEventListener("mousedown", handleOutsideClick);
  document.removeEventListener("keydown", handleEscape);
};


}, []);

const SelectedIcon = selectedOption.icon;

return (
<div
ref={dropdownRef}
className={`relative ${compact ? "w-full min-w-[145px]" : "w-full"}`}
>
<button
type="button"
disabled={disabled}
onClick={() => setIsOpen((prev) => !prev)}
aria-expanded={isOpen}
aria-haspopup="listbox"
className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-white text-left transition-all duration-300
          ${
            compact ? "px-3 py-2.5" : "px-4 py-3.5"
          }
          ${
            isOpen
              ? "border-violet-400 shadow-[0_0_0_3px_rgba(139,92,246,0.10)]"
              : "border-gray-200 hover:border-violet-300 hover:shadow-md"
          }
          disabled:cursor-not-allowed disabled:opacity-60`}
> <div className="flex min-w-0 items-center gap-2.5">
<div
className={`flex shrink-0 items-center justify-center rounded-lg ${selectedOption.iconBg} ${selectedOption.color}
              ${compact ? "h-8 w-8" : "h-10 w-10"}`}
>
<SelectedIcon className={compact ? "text-base" : "text-lg"} /> </div>


      <div className="min-w-0">
        <p
          className={`truncate font-bold text-gray-800 ${
            compact ? "text-xs" : "text-sm"
          }`}
        >
          {selectedOption.label}
        </p>

        {!compact && (
          <p className="mt-0.5 truncate text-[11px] text-gray-400">
            {selectedOption.description}
          </p>
        )}
      </div>
    </div>

    <FiChevronDown
      className={`shrink-0 text-gray-400 transition-transform duration-300 ${
        isOpen ? "rotate-180 text-violet-600" : ""
      }`}
    />
  </button>

  {isOpen && (
    <div className="absolute left-0 top-full z-[200] mt-2 w-full min-w-[230px] overflow-hidden rounded-2xl border border-violet-100 bg-white p-2 shadow-[0_18px_50px_rgba(45,25,90,0.18)] animate-role-dropdown">
      <div className="px-3 pb-2 pt-2">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-gray-400">
          Select Account Role
        </p>
      </div>

      <div className="space-y-1">
        {roleOptions.map((option) => {
          const Icon = option.icon;
          const isSelected = value === option.value;

          return (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-left transition-all duration-200 ${
                isSelected
                  ? "bg-gradient-to-r from-violet-50 to-fuchsia-50"
                  : "hover:bg-gray-50"
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-200 ${
                    isSelected
                      ? "bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-200"
                      : `${option.iconBg} ${option.color} group-hover:scale-105`
                  }`}
                >
                  <Icon className="text-lg" />
                </div>

                <div className="min-w-0">
                  <p
                    className={`text-sm font-bold ${
                      isSelected
                        ? "text-violet-700"
                        : "text-gray-800 group-hover:text-violet-700"
                    }`}
                  >
                    {option.label}
                  </p>

                  <p className="mt-0.5 text-[10px] text-gray-400">
                    {option.description}
                  </p>
                </div>
              </div>

              {isSelected && (
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white shadow-sm">
                  <FiCheck className="text-sm" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-2 border-t border-gray-100 px-3 py-2">
        <p className="text-center text-[9px] font-bold tracking-[0.15em] text-gray-400">
          AUREN · ACCOUNT PERMISSIONS
        </p>
      </div>
    </div>
  )}

  <style>{`
    @keyframes roleDropdown {
      from {
        opacity: 0;
        transform: translateY(-7px) scale(0.98);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .animate-role-dropdown {
      animation: roleDropdown 0.2s ease-out;
      transform-origin: top center;
    }

    @media (prefers-reduced-motion: reduce) {
      .animate-role-dropdown {
        animation: none;
      }
    }
  `}</style>
</div>


);
};

const UserManagement = () => {
const dispatch = useDispatch();
const navigate = useNavigate();

const { user } = useSelector((state) => state.auth);

const {
users = [],
loading,
error,
} = useSelector((state) => state.admin);

const [formData, setFormData] = useState({
name: "",
email: "",
password: "",
role: "customer",
});

const [searchTerm, setSearchTerm] = useState("");

useEffect(() => {
if (user && user.role !== "admin") {
navigate("/");
}
}, [user, navigate]);

useEffect(() => {
if (user && user.role === "admin") {
dispatch(fetchAllUsers());
}
}, [dispatch, user]);

const handleChange = (e) => {
setFormData((prev) => ({
...prev,
[e.target.name]: e.target.value,
}));
};

const handleSubmit = async (e) => {
e.preventDefault();


const result = await dispatch(createUser(formData));

if (createUser.fulfilled.match(result)) {
  setFormData({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });
}


};

const handleRoleChange = (userId, newRole) => {
dispatch(
updateUser({
id: userId,
role: newRole,
})
);
};

const handleDeleteUser = (userId) => {
if (
window.confirm(
"Are you sure you want to delete this user?"
)
) {
dispatch(deleteUser(userId));
}
};

const filteredUsers = users.filter((item) => {
const search = searchTerm.toLowerCase();


return (
  item.name?.toLowerCase().includes(search) ||
  item.email?.toLowerCase().includes(search) ||
  item.role?.toLowerCase().includes(search)
);


});

const adminCount = users.filter(
(item) => item.role === "admin"
).length;

const customerCount = users.filter(
(item) => item.role === "customer"
).length;

return ( <div className="min-h-screen bg-[#f8f7ff] px-4 py-6 sm:px-6 lg:px-8"> <div className="mx-auto max-w-[1500px]">


    {/* PAGE HEADER */}
    <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
      <div>
        <div className="mb-2 flex items-center gap-2">
          <span className="h-1.5 w-7 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500" />
          <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-violet-600">
            AUREN Administration
          </p>
        </div>

        <h1 className="text-2xl font-black tracking-tight text-gray-900 sm:text-3xl">
          User Management
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Manage customer accounts, roles and access permissions.
        </p>
      </div>

      <button
        type="button"
        onClick={() => dispatch(fetchAllUsers())}
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-violet-200 bg-white px-4 py-3 text-sm font-bold text-violet-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400 hover:shadow-md disabled:opacity-50 sm:self-auto"
      >
        <FiRefreshCw
          className={loading ? "animate-spin" : ""}
        />
        Refresh Users
      </button>
    </div>

    {/* STAT CARDS */}
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="rounded-2xl border border-white bg-white p-5 shadow-[0_8px_30px_rgba(79,70,229,0.06)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Total Users
            </p>
            <h3 className="mt-2 text-3xl font-black text-gray-900">
              {users.length}
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
            <FiUsers className="text-xl" />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white bg-white p-5 shadow-[0_8px_30px_rgba(79,70,229,0.06)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Customers
            </p>
            <h3 className="mt-2 text-3xl font-black text-gray-900">
              {customerCount}
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <FiUser className="text-xl" />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white bg-white p-5 shadow-[0_8px_30px_rgba(79,70,229,0.06)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Administrators
            </p>
            <h3 className="mt-2 text-3xl font-black text-gray-900">
              {adminCount}
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-fuchsia-50 text-fuchsia-600">
            <FiShield className="text-xl" />
          </div>
        </div>
      </div>
    </div>

    {/* ERROR MESSAGE */}
    {error && (
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        <FiAlertCircle className="mt-0.5 shrink-0 text-lg" />
        <div>
          <p className="font-bold">Something went wrong</p>
          <p className="mt-1">{error}</p>
        </div>
      </div>
    )}

    {/* ADD USER FORM */}
    <div className="mb-8 overflow-visible rounded-3xl border border-white bg-white p-5 shadow-[0_10px_40px_rgba(79,70,229,0.07)] sm:p-7">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-200">
          <FiUserPlus className="text-xl" />
        </div>

        <div>
          <h2 className="text-lg font-black text-gray-900">
            Add New User
          </h2>
          <p className="text-xs text-gray-400">
            Create a new account and assign its access role.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* NAME */}
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
              Full Name
            </label>

            <div className="relative">
              <FiUser className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                required
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
              Email Address
            </label>

            <div className="relative">
              <FiMail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                required
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
              Password
            </label>

            <div className="relative">
              <FiLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="password"
                name="password"
                autoComplete="new-password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create password"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                required
              />
            </div>
          </div>

          {/* CUSTOM ROLE DROPDOWN */}
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
              Account Role
            </label>

            <CustomRoleSelect
              value={formData.role}
              onChange={(newRole) =>
                setFormData((prev) => ({
                  ...prev,
                  role: newRole,
                }))
              }
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-400">
            Choose the correct role before creating the account.
          </p>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-violet-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FiUserPlus />
            {loading ? "Creating User..." : "Create User"}
          </button>
        </div>
      </form>
    </div>

    {/* USER LIST */}
    <div className="overflow-hidden rounded-3xl border border-white bg-white shadow-[0_10px_40px_rgba(79,70,229,0.06)]">

      {/* TABLE HEADER */}
      <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 className="text-lg font-black text-gray-900">
            All Users
          </h2>
          <p className="mt-1 text-xs text-gray-400">
            View and manage registered accounts.
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search users..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-10 text-sm outline-none transition-all focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-red-500"
              aria-label="Clear search"
            >
              <FiX />
            </button>
          )}
        </div>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="flex items-center justify-center gap-3 py-12 text-sm font-semibold text-violet-600">
          <FiRefreshCw className="animate-spin text-lg" />
          Loading users...
        </div>
      )}

      {/* TABLE */}
      {!loading && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead>
              <tr className="bg-[#faf9ff] text-[10px] font-extrabold uppercase tracking-[0.15em] text-gray-400">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Email Address</th>
                <th className="px-6 py-4">Account Role</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((item) => (
                  <tr
                    key={item._id}
                    className="transition-colors duration-200 hover:bg-violet-50/40"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-fuchsia-100 text-sm font-black uppercase text-violet-700">
                          {item.name?.charAt(0) || "U"}
                        </div>

                        <div>
                          <p className="text-sm font-bold text-gray-800">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-[10px] text-gray-400">
                            ID: {item._id?.slice(-8)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-500">
                      {item.email}
                    </td>

                    {/* CUSTOM TABLE ROLE DROPDOWN */}
                    <td className="px-6 py-4">
                      <CustomRoleSelect
                        compact
                        value={item.role}
                        onChange={(newRole) =>
                          handleRoleChange(item._id, newRole)
                        }
                      />
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteUser(item._id)}
                        className="inline-flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-100"
                      >
                        <FiTrash2 />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-14 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-2xl text-violet-400">
                      <FiUsers />
                    </div>

                    <p className="mt-4 text-sm font-bold text-gray-700">
                      No users found
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {searchTerm
                        ? "Try searching with another name, email or role."
                        : "Registered users will appear here."}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* TABLE FOOTER */}
      <div className="flex flex-col gap-2 border-t border-gray-100 bg-[#faf9ff] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-gray-500">
          Showing{" "}
          <span className="font-bold text-gray-800">
            {filteredUsers.length}
          </span>{" "}
          of{" "}
          <span className="font-bold text-gray-800">
            {users.length}
          </span>{" "}
          users
        </p>

        <p className="text-[10px] font-bold tracking-wider text-gray-400">
          AUREN · USER CONTROL CENTER
        </p>
      </div>
    </div>
  </div>
</div>


);
};

export default UserManagement;
