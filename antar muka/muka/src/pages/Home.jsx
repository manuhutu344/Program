import React, {useState, useEffect} from 'react'
import {Link} from 'react-router-dom'
import {Navbar, Container, Alert, Button, Card, Form} from 'react-bootstrap'
import api from '../api'
import { toast } from 'react-toastify'

function Home() {
    const [profil, setProfil] = useState(null)
    const [belumLogin, setBelumLogin] = useState(false)
    const [state, setState] = useState({user_name: '', user_email: '', user_password: ''})

    useEffect(()=>{
        api.get('/auth/profile').then((resp)=>setProfil(resp.data.user)).catch(()=>setBelumLogin(true))
    },[])

    function handleChange(e){
        setState({...state, [e.target.name]: e.target.value})
    }
    async function handlePost(e){
        e.preventDefault()
        try{
            await api.post('/post/buat', state)
            toast.success('Post berhasil dibuat')
            setState({user_name: '', user_email: '', user_password: ''})
        }catch(err){
            toast.error('Gagal membuat post')
        }
    }
  return (
    <>
    <Navbar bg="dark" variant="dark" className='px-4'>
        <Navbar.Brand>Home</Navbar.Brand>
        <Navbar.Text className='ms-auto text-white'>
            {profil ? `Selamat Datang, ${profil.username}`:''}
        </Navbar.Text>
    </Navbar>

    <Container className='mt-4'>
        {
            belumLogin ? (
            <Alert variant='warning' className="text-center">
                Anda belum Login
                <div className='mt-2'>
                    <Link to="/login">
                        <Button variant='primary'>Login</Button>
                    </Link>
                </div>
            </Alert>
            ):profil ?(
                <>
                    <p>Selamat Datang, {profil.username}</p>
                    <Card className='shadow-sm'>
                        <Card.Body>
                            <Card.Title className='mb-3'>Tambah Data</Card.Title>
                        <Form onSubmit={handlePost}>
                        <Form.Group className="mb-3">
                            <Form.Label>Nama</Form.Label>
                            <Form.Control
                            name="user_name"
                            placeholder="Masukan nama"
                            value={state.user_name}
                            onChange={handleChange}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                            type="email"
                            name="user_email"
                            placeholder="Masukan email"
                            value={state.user_email}
                            onChange={handleChange}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                            type="password"
                            name="user_password"
                            placeholder="Masukan password"
                            value={state.user_password}
                            onChange={handleChange}
                            />
                        </Form.Group>
                        <Button type="submit" variant="primary" className="w-100">
                            Post Data
                        </Button>
                        </Form>
                        </Card.Body>
                    </Card>
                </>
            ):(
                <p>Loading...</p>
            )
        }
    </Container>
    </>
  )
}

export default Home