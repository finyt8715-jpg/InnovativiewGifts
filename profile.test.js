import test from 'node:test'
import assert from 'node:assert/strict'
import profile, {saveProfile} from './api/profile.js'
test('anonymous requests cannot write',async()=>{
  const res={setHeader(){},end(){}}
  await profile({method:'POST',body:{employeeId:'fake'}},res)
  assert.equal(res.statusCode,401)
})
test('stores only ID and email, no gift or other fields',async()=>{
  const db={collection:name=>{assert.equal(name,'employees');return {updateOne:(...args)=>args}}}
  assert.deepEqual(await saveProfile(db,{employeeId:'A1',email:'test@example.org',gift:'watch'}),
    [{_id:'A1'},{$set:{email:'test@example.org'}},{upsert:true}])
})
