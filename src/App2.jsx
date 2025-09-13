import React from 'react'
import UseForm from './UseForm'

const App2 = () => {

    const {data,formHandle,saveForm,Clearform}=UseForm({username:'',useremail:'',userrpass:'',userskill:'',userprofile:''});

  return (
    <div>
     <div className="container mt-4 pt-5
     ">
      <div className="row justify-content-center ">
        <div className="col">
          <div className="card shadow p-4">
            <h3 className="mb-3">Registration Form</h3>

            <form onSubmit={saveForm}>
              {/* Username */}
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className="form-control"
                  name="username"
                  value={data.username}
                  onChange={formHandle}
                  placeholder="Enter your name"
                  required
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="useremail"
                  value={data.useremail}
                  onChange={formHandle}
                  placeholder="Enter your email"
                  required
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  name="userrpass"
                  value={data.userrpass}
                  onChange={formHandle}
                  placeholder="Enter your password"
                  required
                />
              </div>

              {/* Skills */}
              <div className="mb-3">
                <label className="form-label">Skill</label>
                <select
                  className="form-select"
                  name="userskill"
                  value={data.userskill}
                  onChange={formHandle}
                  ref={Clearform}
                  required
                >
                  <option value="">Select Skill</option>
                  <option value="React">React</option>
                  <option value="Node">Node</option>
                  <option value="Express">Express</option>
                  <option value=".Net">.Net</option>
                </select>
              </div>

              {/* File Upload */}
              <div className="mb-3">
                <label className="form-label">Profile</label>
                <input
                  type="file"
                  className="form-control"
                  name="userprofile"
                  onChange={formHandle}
                />
              </div>

              {/* Submit */}
              <button type="submit" className="btn btn-primary w-100">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default App2
