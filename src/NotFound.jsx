import { Link } from 'react-router-dom';
export default function NotFound() {
	return ( 
	<>
	        <div className=' my-2 text-center'>
	            <h1 className='font-size-50 mb-3'>404 Page Not Found</h1> <br />
	            <span className='sp display-block mb-3'></span><br />
	            <p className='lead'>The page you are looking for is not found</p><br />
				<Link to='/' className='btn btn-primary'>Go Home</Link>
	        </div>
	</>
	)   
}
