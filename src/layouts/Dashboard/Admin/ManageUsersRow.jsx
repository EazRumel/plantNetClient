import React, { useState } from "react";
import UpdateUserModal from "./UpdateUserModal";
import Swal from 'sweetalert2';


import { Notyf } from "notyf";
import userAxiosSecure from "../../../hooks/userAxiosSecure";
import { Trash2 } from "lucide-react";

const ManageUsersRow = ({ user, refetch }) => {

  const { email, role, status } = user;

  const axiosSecure = userAxiosSecure();

  const [isOpen, setIsOpen] = useState(false);

  const notyf = new Notyf({
    duration: 2000,
    position: {
      x: "center",
      y: "top",
    },
  });


  const handleUpdateRole = async (selectedRole) => {

    try {

      if (selectedRole === role) return;

      await axiosSecure.patch(`/users/role/${email}`, {
        role: selectedRole
      });

      notyf.success("Role Updated");

      refetch();

    } catch (error) {

      //console.log(error);

      notyf.error(error?.response?.data);

    } finally {

      setIsOpen(false);

    }
  };


const handleMakeDelete = (user) =>{ 
     Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) {
      axiosSecure.delete(`/users/${user._id}`)
     
      .then(response=>{
        console.log(response.data)
        console.log(user)

        refetch()
        if(response.data.deletedCount > 0){
         Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
      });
      }
      })  
      .catch(error=>{
        console.log(error.message)
      })
    }
  })
  }

  return (
    <tr className="hover:bg-gray-50 transition-colors">

      {/* Email */}
      <td className="px-6 py-4">
        <div className="text-sm font-medium text-gray-700">
          {email}
        </div>
      </td>


      {/* Role */}
      <td className="px-6 py-4">

        <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-semibold capitalize">
          {role}
        </span>

      </td>


      {/* Status */}
      <td className="px-6 py-4">

        {
          status ? (

            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold
                ${
                  status === "Requested"
                    ? "bg-yellow-50 text-yellow-600"
                    : "bg-green-50 text-green-600"
                }
              `}
            >
              {status}
            </span>

          ) : (

            <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-50 text-red-500 text-xs font-semibold">
              Unavailable
            </span>

          )
        }

      </td>


      {/* Action */}
      <td className="px-6 py-4">

        <button
          onClick={() => setIsOpen(true)}
          className="
            px-4 py-2
            rounded-lg
            bg-green-50
            text-green-600
            text-sm
            font-semibold
            hover:bg-green-500
            hover:text-white
            transition-all
            duration-200
            cursor-pointer
          "
        >
          Update Role
        </button>


        <UpdateUserModal
          handleUpdateRole={handleUpdateRole}
          role={role}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />

      </td>

      {/* Delete User */}

        <td className="px-3 py-2">

        <button
                      type="button"
                      onClick={()=>handleMakeDelete(user)}
                      className="cursor-pointer inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm shadow-red-600/20 transition hover:bg-red-700 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-red-500/20"
                    >
                      <Trash2 size={17} />
                      Delete User
                    </button>
      </td>

    </tr> 
  );
};

export default ManageUsersRow;