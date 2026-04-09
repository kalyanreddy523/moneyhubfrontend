'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from "../../components/auth-provider";
import { UserMenu } from "../../components/user-menu";
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import BadgeIcon from '@mui/icons-material/Badge';
import {
    LayoutDashboard,
    Package,
    Users,
    DollarSign,
    TrendingUp,
    Target,
    CheckCircle,
    Clock,
    Star,
    Crown,
    Shield,
    Eye,
    BarChart3,
    Activity,
    Calendar,
    Award,
    Zap,
    FileText,
    ShoppingCart,
    Briefcase,
    PieChart,
} from "lucide-react";
import { Input } from '../../components/ui/input';
import { parseJSON } from 'date-fns';
import { Button } from '../../components/ui/button';
import '../../node_modules/bootstrap/dist/css/bootstrap.css';
import '../../node_modules/bootstrap/dist/js/bootstrap';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import logo from '../images/moneymitra.jpg';




const Profile = () => {
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);


    const { user } = useAuth();
    const [currentTime, setCurrentTime] = useState(new Date());
    const [Name, setName] = useState('');
    const [Email, setEmail] = useState('');
    const [Mobile, setMobile] = useState('');
    const [Location, setLocation] = useState('');
    const [data, setData] = useState({
        id: "",
        Name: "",
        Email: "",
        Mobile: "",
        Location: "",
    });
    const [products, setProducts] = useState([]);
    const cardRef = useRef();

    const handleDownloadPDF = () => {
        const input = cardRef.current;
        html2canvas(input).then((canvas) => {
            const imgData = canvas.toDataURL('image/png');

            // Visiting card size in points
            const pdfWidth = 112; // 3.5 inches * 72 points
            const pdfHeight = 123; // 2 inches * 72 points

            const pdf = new jsPDF({
                unit: 'pt',
                format: [pdfWidth, pdfHeight],
            });

            // Set background color (e.g., dark blue)
            pdf.setFillColor(10, 36, 99); // RGB for a navy blue background
            pdf.rect(0, 0, pdfWidth, pdfHeight, 'F'); // draw filled rectangle as background

            // Calculate image size to fit card and maintain aspect ratio
            const imgProps = pdf.getImageProperties(imgData);
            const imgAspectRatio = imgProps.width / imgProps.height;

            let renderWidth = pdfWidth;
            let renderHeight = renderWidth / imgAspectRatio;

            if (renderHeight > pdfHeight) {
                renderHeight = pdfHeight;
                renderWidth = renderHeight * imgAspectRatio;
            }

            // Center image on card
            const x = (pdfWidth - renderWidth) / 2;
            const y = (pdfHeight - renderHeight) / 2;

            pdf.addImage(imgData, 'PNG', x, y, renderWidth, renderHeight);
            pdf.save('visiting-card.pdf');
        });
    };

    const handleUpdateAgent = async () => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${data.id}`, {
                method: 'PUT', // or 'POST' depending on your API
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data), // assuming `data` holds the updated agent info
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            alert("Update Successful");
            // Optionally update UI or show success message here
        } catch (error) {
            console.error('Failed to update agent:', error);
            // Optionally show error feedback to user here
        }
    };


    const fetchProducts = () => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`)
            .then(response => response.json())
            .then(data => setProducts(data));
    }

    useEffect(() => {
        const agent = localStorage.getItem("user");
        if (agent) {
            setData(JSON.parse(agent));
        }
        fetchProducts();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData(prevData => ({
            ...prevData,
            [name]: value,
        }));
    };


    const getRoleInfo = () => {
        switch (user?.Role) {
            case "admin":
                return {
                    label: "Administrator",
                    icon: Shield,
                    color: "bg-red-100 text-red-800 border-red-200",
                    gradient: "from-red-500 to-red-600",
                    commission: "Full Access",
                };
            case "gold_freelancer":
                return {
                    label: "Gold Freelancer",
                    icon: Crown,
                    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
                    gradient: "from-yellow-500 to-yellow-600",
                    commission: "75%",
                };
            case "premium_freelancer":
                return {
                    label: "Premium Freelancer",
                    icon: Star,
                    color: "bg-blue-100 text-blue-800 border-blue-200",
                    gradient: "from-blue-500 to-blue-600",
                    commission: "65%",
                };
            default:
                return {
                    label: "Freelancer",
                    icon: Users,
                    color: "bg-green-100 text-green-800 border-green-200",
                    gradient: "from-green-500 to-green-600",
                    commission: "60%",
                };
        }
    };

    const roleInfo = getRoleInfo();
    const RoleIcon = roleInfo.icon;

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        });
    };

    const formatDate = (date) => {
        return date.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    return (
        <>
            <header className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-50 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg">
                                <img src={logo} alt='logo' className='img-fluid'/>
                            </div>
                            <div>
                                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                                    Moneyhub Dashboard
                                </h1>
                                <p className="text-xs text-gray-500">
                                    {formatDate(currentTime)} • {formatTime(currentTime)}
                                </p>
                            </div>
                        </div>
                        <UserMenu />
                    </div>
                </div>
            </header>
            <div className='container-fluid'>
                <div className="row">
                    <div className='col-4 pt-3'>
                        <div
                            ref={cardRef}
                            className="card"
                            style={{
                                width: '600px',
                                height: '300px',
                                backgroundImage:
                                    'url(https://images.pexels.com/photos/6985136/pexels-photo-6985136.jpeg?cs=srgb&dl=pexels-codioful-6985136.jpg&fm=jpg)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                color: 'white',
                                position: 'relative',
                                padding: '0px',
                                borderRadius: '10px',
                                boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                            }}
                        >
                            <div
                                style={{
                                    position: 'absolute',
                                    bottom: '20px',
                                    left: '20px',
                                    padding: '10px',
                                    borderRadius: '8px',
                                    color: "black",
                                    display: "flex",
                                    alignContent: "space-between"
                                }}
                            >
                                <div>
                                    <div className='d-flex'>
                                        <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg">
                                            <img src={logo} alt='logo' className='img-fluid' />
                                        </div>
                                        <h1 className='ms-2'>Moneymitra</h1>
                                    </div>
                                    <p><BadgeIcon /> {data.id}</p>
                                    <p><PersonIcon /> {data.Name}</p>
                                    <p><PhoneIcon /> {data.Mobile}</p>
                                    <p><EmailIcon /> {data.Email}</p>
                                </div>
                                <div style={{paddingTop:"75px"}}>
                                    <p className='fw-bold'>Products:</p>
                                    {products.map((product)=>(
                                        <p>{product.producttype}</p>
                                    ))}
                                </div>
                            </div>
                            <button onClick={handleDownloadPDF} style={{ marginTop: '0px', textAlign: "end", color: "black" }}><DownloadForOfflineIcon /></button>
                        </div>
                    </div>
                </div>
            </div>
            <div className='container-fluid'>
                <div className='row p-2'>
                    <div className='col-6'>
                        <Input
                            type="text"
                            name="Name"
                            value={data.Name}
                            onChange={handleChange}
                        />
                        <br />
                        <Input
                            type="email"
                            name="Email"
                            value={data.Email}
                            onChange={handleChange}
                        />
                        <br />
                    </div>
                    <div className='col-6'>
                        <Input
                            type="text"
                            name="Mobile"
                            value={data.Mobile}
                            onChange={handleChange}
                        />
                        <br />
                        <Input
                            type="text"
                            name="Location"
                            value={data.Location}
                            onChange={handleChange}
                        />
                        <br />
                    </div>
                    <div className='col-12 text-center'>
                        <Button onClick={handleUpdateAgent}>Update</Button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Profile;