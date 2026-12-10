import React, { useState, useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { assets } from '../../assets_frontend/assets'
import axios from 'axios'
import { toast } from 'react-toastify'
const MyProfile = () => {
  const { userData, setUserdata, token, backendUrl, loadUserProfileData } = useContext(AppContext)

  const [isEdit, setIsEdit] = useState(false)
  const [image, setImage] = useState(false)

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData();
      formData.append('name', userData.name);
      formData.append('phone', userData.phone);
      formData.append('dob', userData.dob);
      formData.append('gender', userData.gender);
      formData.append('address', JSON.stringify(userData.address));
      if (image) {
        formData.append('image', image);
      }

      const { data } = await axios.post(`${backendUrl}/api/user/update-profile`, formData, {
        headers: { token }
      });

      if (data.success) {
        toast.success(data.message);
        await loadUserProfileData();
        setIsEdit(false);
        setImage(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }


  }
  return userData && (
    <div className='max-w-lg flex flex-col gap-2 text-sm pt-5'>
      {/* Profile Image */}
      {
        isEdit ? <label htmlFor='image'>
          <div className='inline-block relative cursor-pointer'>
            <img className='w-36 rounded' src={image ? URL.createObjectURL(image) : userData.image} alt="" />
            <img className='absolute bottom-12 right-12 w-10 ' src={image ? '' : assets.upload_icon} alt="" />
          </div>
          <input type="file" id='image' name='image' className='hidden' accept='image/*' onChange={(e) => setImage(e.target.files[0])} />
        </label> : <img className='w-36 rounded' src={userData.image} alt={userData.name} />
      }
      {/* Name Section */}
      {
        isEdit ? (
          <input
            id='profile-name'
            name='name'
            autoComplete='name'
            className='bg-gray-100 text-3xl font-medium max-w-60 mt-4 p-1 rounded'
            type="text"
            value={userData.name}
            onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))}
          />
        ) : (
          <p className='font-medium text-3xl text-neutral-800 mt-4'>{userData.name}</p>
        )
      }

      <hr className='bg-zinc-400 h-[1px] border-none' />

      {/* Contact Information */}
      <div>
        <p className='text-neutral-500 underline mt-3'>CONTACT INFORMATION</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          <p className='font-medium'>Email id:</p>
          <p className='text-blue-500'>{userData.email}</p>

          <p className='font-medium'>Phone:</p>
          {
            isEdit ? (
              <input
                id='profile-phone'
                name='phone'
                autoComplete='tel'
                className='bg-gray-100 max-w-52 p-1 rounded'
                type="text"
                value={userData.phone}
                onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))}
              />
            ) : (
              <p className='text-blue-400'>{userData.phone}</p>
            )
          }

          <p className='font-medium'>Address:</p>
          {
            isEdit ? (
              <p>
                <input
                  id='profile-address-line1'
                  name='addressLine1'
                  autoComplete='address-line1'
                  className='bg-gray-100 p-1 rounded w-full mb-1'
                  type="text"
                  value={userData.address.line1}
                  onChange={e => setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))}
                />
                <br />
                <input
                  id='profile-address-line2'
                  name='addressLine2'
                  autoComplete='address-line2'
                  className='bg-gray-100 p-1 rounded w-full'
                  type="text"
                  value={userData.address.line2}
                  onChange={e => setUserData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))}
                />
              </p>
            ) : (
              <p className='text-gray-500'>
                {userData.address.line1}
                <br />
                {userData.address.line2}
              </p>
            )
          }
        </div>
      </div>

      {/* Basic Information */}
      <div>
        <p className='text-neutral-500 underline mt-3'>BASIC INFORMATION</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          <p className='font-medium'>Gender:</p>
          {
            isEdit ? (
              <select
                id='profile-gender'
                name='gender'
                className='max-w-20 bg-gray-100 p-1 rounded'
                value={userData.gender}
                onChange={e => setUserData(prev => ({ ...prev, gender: e.target.value }))}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            ) : (
              <p className='text-gray-400'>{userData.gender}</p>
            )
          }

          <p className='font-medium'>Birthday:</p>
          {
            isEdit ? (
              <input
                id='profile-dob'
                name='dob'
                autoComplete='bday'
                className='max-w-28 bg-gray-100 p-1 rounded'
                type="date"
                value={userData.dob}
                onChange={e => setUserData(prev => ({ ...prev, dob: e.target.value }))}
              />
            ) : (
              <p className='text-gray-400'>{userData.dob}</p>
            )
          }
        </div>
      </div>

      {/* Action Buttons */}
      <div className='mt-10 flex gap-4'>
        {
          isEdit ? (
            <button
              className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-300'
              onClick={updateUserProfileData}
            >
              Save information
            </button>
          ) : (
            <button
              className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-300'
              onClick={() => setIsEdit(true)}
            >
              Edit
            </button>
          )
        }
      </div>
    </div>
  )
}

export default MyProfile