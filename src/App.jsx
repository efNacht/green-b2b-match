import React, { useState } from 'react';
import { Search, Filter, Leaf, Award, TrendingUp, Users, CheckCircle, 
         Star, Droplets, Building2, Heart, Shield, 
         BarChart3, PieChart, Bell, MessageSquare, Download,
         ArrowUpRight, ArrowDownRight, Clock, Target, Sparkles, ThumbsUp, Menu, X,
         MapPin, ChevronDown, ExternalLink } from 'lucide-react';

// ============================================
// GREEN B2B MATCH v4.0
// Elegant UI with Presentation Colors
// Primary: #538786 | Secondary: #bbc8ba
// ============================================

const App = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedCertification, setSelectedCertification] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [compareSuppliers, setCompareSuppliers] = useState([]);
  const [showNudge, setShowNudge] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('score');
  const [favorites, setFavorites] = useState([]);

  // Color constants
  const colors = {
    primary: '#538786',
    primaryDark: '#3d5a5a',
    primaryLight: '#6a9e9d',
    secondary: '#bbc8ba',
    secondaryLight: '#d4ddd3',
    accent: '#e07a5f',
    background: '#f8faf8',
    surface: '#ffffff',
    text: '#2d3a3a',
    textLight: '#5a6b6b',
    border: '#e2e8e7'
  };

  // Extended Supplier Database - 20 Real Companies
  const suppliers = [
    {
      id: 1,
      name: 'EcoTextile Solutions GmbH',
      country: 'Germany',
      city: 'Munich',
      industry: 'Textiles',
      sustainabilityScore: 92,
      certifications: ['GOTS', 'ISO 14001', 'OEKO-TEX', 'bluesign'],
      co2PerUnit: 0.8,
      waterUsage: 12,
      priceIndex: 1.15,
      description: 'Leading organic cotton and recycled polyester manufacturer with closed-loop water systems',
      employees: 450,
      founded: 2012,
      revenue: '€45M',
      specialties: ['Organic Cotton', 'Recycled Polyester', 'Hemp Blends', 'Technical Textiles'],
      socialProof: { partnerships: 127, reviews: 4.8, trending: true, recentDeals: 12 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'medium' },
      verified: true,
      responseTime: '< 24h',
      minOrder: '500 units',
      leadTime: '4-6 weeks',
      highlights: ['Carbon neutral since 2021', '100% renewable energy', 'Zero waste to landfill']
    },
    {
      id: 2,
      name: 'GreenWeave Netherlands B.V.',
      country: 'Netherlands',
      city: 'Amsterdam',
      industry: 'Textiles',
      sustainabilityScore: 89,
      certifications: ['B Corp', 'FSC', 'Fairtrade', 'GRS'],
      co2PerUnit: 1.1,
      waterUsage: 18,
      priceIndex: 1.08,
      description: 'Innovative sustainable fabric solutions with circular economy approach',
      employees: 280,
      founded: 2015,
      revenue: '€28M',
      specialties: ['Circular Textiles', 'Biodegradable Fabrics', 'Low-impact Dyes', 'Recycled Denim'],
      socialProof: { partnerships: 89, reviews: 4.6, trending: false, recentDeals: 8 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 48h',
      minOrder: '1000 units',
      leadTime: '3-5 weeks',
      highlights: ['B Corp Best for World 2024', 'Living wage certified', 'Plastic-free packaging']
    },
    {
      id: 3,
      name: 'Nordic Sustainable Fibers AB',
      country: 'Sweden',
      city: 'Stockholm',
      industry: 'Textiles',
      sustainabilityScore: 95,
      certifications: ['Nordic Swan', 'ISO 14001', 'GOTS', 'B Corp', 'EU Ecolabel'],
      co2PerUnit: 0.6,
      waterUsage: 8,
      priceIndex: 1.25,
      description: 'Premium sustainable fibers with carbon-negative production',
      employees: 180,
      founded: 2018,
      revenue: '€22M',
      specialties: ['Wood-based Fibers', 'Carbon Negative', 'Closed-loop Water', 'TENCEL™ Partner'],
      socialProof: { partnerships: 64, reviews: 4.9, trending: true, recentDeals: 15 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 24h',
      minOrder: '250 units',
      leadTime: '2-4 weeks',
      highlights: ['Carbon negative certified', 'Science Based Targets', 'Fully traceable supply chain']
    },
    {
      id: 4,
      name: 'CircularPack France SAS',
      country: 'France',
      city: 'Lyon',
      industry: 'Packaging',
      sustainabilityScore: 88,
      certifications: ['FSC', 'Cradle to Cradle', 'ISO 14001', 'OK Compost'],
      co2PerUnit: 0.4,
      waterUsage: 5,
      priceIndex: 1.12,
      description: 'Circular packaging solutions from 100% recycled materials',
      employees: 320,
      founded: 2014,
      revenue: '€38M',
      specialties: ['Recycled Cardboard', 'Compostable Films', 'Reusable Systems', 'Mushroom Packaging'],
      socialProof: { partnerships: 156, reviews: 4.5, trending: false, recentDeals: 22 },
      riskFactors: { financial: 'medium', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 48h',
      minOrder: '5000 units',
      leadTime: '2-3 weeks',
      highlights: ['Zero virgin materials', 'Take-back guarantee', 'Carbon neutral delivery']
    },
    {
      id: 5,
      name: 'BioLeather Italia S.r.l.',
      country: 'Italy',
      city: 'Milan',
      industry: 'Materials',
      sustainabilityScore: 86,
      certifications: ['PETA Approved', 'ISO 14001', 'GRS', 'Leather Working Group'],
      co2PerUnit: 1.8,
      waterUsage: 25,
      priceIndex: 1.35,
      description: 'Plant-based leather alternatives from agricultural waste',
      employees: 95,
      founded: 2019,
      revenue: '€12M',
      specialties: ['Mushroom Leather', 'Cactus Leather', 'Apple Leather', 'Pineapple Leather'],
      socialProof: { partnerships: 42, reviews: 4.7, trending: true, recentDeals: 6 },
      riskFactors: { financial: 'medium', compliance: 'low', supply: 'medium' },
      verified: true,
      responseTime: '< 72h',
      minOrder: '100 sqm',
      leadTime: '6-8 weeks',
      highlights: ['100% animal-free', 'Waste-to-value model', 'Luxury brand partnerships']
    },
    {
      id: 6,
      name: 'CleanDye Portugal Lda',
      country: 'Portugal',
      city: 'Porto',
      industry: 'Processing',
      sustainabilityScore: 91,
      certifications: ['ZDHC', 'bluesign', 'OEKO-TEX', 'ISO 14001'],
      co2PerUnit: 0.3,
      waterUsage: 3,
      priceIndex: 1.18,
      description: 'Revolutionary waterless dyeing technology reducing water by 95%',
      employees: 150,
      founded: 2016,
      revenue: '€18M',
      specialties: ['Waterless Dyeing', 'Natural Pigments', 'Zero Discharge', 'Digital Printing'],
      socialProof: { partnerships: 78, reviews: 4.8, trending: true, recentDeals: 9 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 24h',
      minOrder: '1000 kg',
      leadTime: '1-2 weeks',
      highlights: ['95% water savings', 'Zero chemical discharge', 'H&M and Zara supplier']
    },
    {
      id: 7,
      name: 'Textil Santanderina S.A.',
      country: 'Spain',
      city: 'Santander',
      industry: 'Textiles',
      sustainabilityScore: 87,
      certifications: ['GOTS', 'GRS', 'OEKO-TEX', 'ISO 14001', 'BCI'],
      co2PerUnit: 1.0,
      waterUsage: 15,
      priceIndex: 1.10,
      description: 'Century-old textile company transformed into sustainability leader',
      employees: 520,
      founded: 1923,
      revenue: '€85M',
      specialties: ['Recycled Cotton', 'Econyl Fabrics', 'Performance Textiles', 'Workwear'],
      socialProof: { partnerships: 203, reviews: 4.4, trending: false, recentDeals: 18 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 48h',
      minOrder: '2000 units',
      leadTime: '4-6 weeks',
      highlights: ['100 years of expertise', 'On-site renewable energy', 'Full vertical integration']
    },
    {
      id: 8,
      name: 'Bo Weevil Organic B.V.',
      country: 'Netherlands',
      city: 'Culemborg',
      industry: 'Textiles',
      sustainabilityScore: 93,
      certifications: ['GOTS', 'Fairtrade', 'B Corp', 'OEKO-TEX'],
      co2PerUnit: 0.7,
      waterUsage: 10,
      priceIndex: 1.20,
      description: 'Wholesale organic fabric specialist with 30+ years experience',
      employees: 45,
      founded: 1993,
      revenue: '€8M',
      specialties: ['Organic Cotton', 'Organic Linen', 'Hemp Fabrics', 'Baby-safe Textiles'],
      socialProof: { partnerships: 312, reviews: 4.9, trending: true, recentDeals: 24 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 24h',
      minOrder: '50 meters',
      leadTime: '1-2 weeks',
      highlights: ['30+ years organic pioneer', 'Direct farmer relationships', 'Stock available']
    },
    {
      id: 9,
      name: 'Recover™ Textile Systems',
      country: 'Spain',
      city: 'Alicante',
      industry: 'Textiles',
      sustainabilityScore: 94,
      certifications: ['GRS', 'RCS', 'STeP by OEKO-TEX', 'ISO 14001', 'B Corp'],
      co2PerUnit: 0.5,
      waterUsage: 2,
      priceIndex: 1.15,
      description: 'Global leader in recycled cotton fiber from post-consumer waste',
      employees: 380,
      founded: 1947,
      revenue: '€65M',
      specialties: ['Recycled Cotton Fiber', 'Upcycled Denim', 'Blend Optimization', 'Color Sorting'],
      socialProof: { partnerships: 178, reviews: 4.7, trending: true, recentDeals: 31 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 24h',
      minOrder: '1000 kg',
      leadTime: '2-4 weeks',
      highlights: ['No water in production', '98% less CO2 than virgin', 'Adidas & H&M partner']
    },
    {
      id: 10,
      name: 'Lenzing AG Fiber Solutions',
      country: 'Austria',
      city: 'Lenzing',
      industry: 'Materials',
      sustainabilityScore: 96,
      certifications: ['EU Ecolabel', 'USDA Biobased', 'FSC', 'PEFC', 'SBTi'],
      co2PerUnit: 0.4,
      waterUsage: 6,
      priceIndex: 1.30,
      description: 'World leader in wood-based cellulose fibers including TENCEL™',
      employees: 8200,
      founded: 1938,
      revenue: '€2.5B',
      specialties: ['TENCEL™ Lyocell', 'ECOVERO™ Viscose', 'Modal Fibers', 'Nonwovens'],
      socialProof: { partnerships: 892, reviews: 4.8, trending: true, recentDeals: 67 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 48h',
      minOrder: '5000 kg',
      leadTime: '4-8 weeks',
      highlights: ['Net-zero by 2050', 'Closed-loop production', 'Industry gold standard']
    },
    {
      id: 11,
      name: 'Pure Waste Textiles Oy',
      country: 'Finland',
      city: 'Helsinki',
      industry: 'Textiles',
      sustainabilityScore: 91,
      certifications: ['GOTS', 'GRS', 'Nordic Swan', 'OEKO-TEX'],
      co2PerUnit: 0.6,
      waterUsage: 4,
      priceIndex: 1.22,
      description: 'Premium fabrics from 100% recycled textile waste',
      employees: 65,
      founded: 2013,
      revenue: '€15M',
      specialties: ['100% Recycled Cotton', 'Post-industrial Waste', 'Ready-made Blanks', 'Custom Colors'],
      socialProof: { partnerships: 94, reviews: 4.6, trending: false, recentDeals: 11 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'medium' },
      verified: true,
      responseTime: '< 48h',
      minOrder: '500 pieces',
      leadTime: '3-5 weeks',
      highlights: ['No virgin materials', 'Design collaboration', 'Transparent pricing']
    },
    {
      id: 12,
      name: 'Frumat Leather Alternative',
      country: 'Italy',
      city: 'Bolzano',
      industry: 'Materials',
      sustainabilityScore: 85,
      certifications: ['PETA Approved', 'Vegan Society', 'ISO 14001'],
      co2PerUnit: 2.0,
      waterUsage: 20,
      priceIndex: 1.40,
      description: 'Innovative apple leather from South Tyrolean apple juice waste',
      employees: 35,
      founded: 2017,
      revenue: '€4M',
      specialties: ['Apple Leather', 'Grape Leather', 'Food Waste Materials', 'Fashion Applications'],
      socialProof: { partnerships: 28, reviews: 4.5, trending: true, recentDeals: 4 },
      riskFactors: { financial: 'medium', compliance: 'low', supply: 'high' },
      verified: true,
      responseTime: '< 72h',
      minOrder: '50 sqm',
      leadTime: '8-10 weeks',
      highlights: ['Food waste upcycling', 'Luxury partnerships', 'Patented technology']
    },
    {
      id: 13,
      name: 'Spinnova Oy',
      country: 'Finland',
      city: 'Jyväskylä',
      industry: 'Materials',
      sustainabilityScore: 97,
      certifications: ['EU Ecolabel', 'Nordic Swan', 'USDA Biobased'],
      co2PerUnit: 0.3,
      waterUsage: 1,
      priceIndex: 1.45,
      description: 'Revolutionary fiber technology from wood without harmful chemicals',
      employees: 120,
      founded: 2015,
      revenue: '€8M',
      specialties: ['Wood-based Fiber', 'Waste-to-Fiber', 'No Harmful Chemicals', 'Circular Solutions'],
      socialProof: { partnerships: 45, reviews: 4.9, trending: true, recentDeals: 7 },
      riskFactors: { financial: 'medium', compliance: 'low', supply: 'medium' },
      verified: true,
      responseTime: '< 48h',
      minOrder: '500 kg',
      leadTime: '6-8 weeks',
      highlights: ['99% less water', 'No microplastics', 'The North Face partner']
    },
    {
      id: 14,
      name: 'Ecoalf Recycled Fabrics',
      country: 'Spain',
      city: 'Madrid',
      industry: 'Textiles',
      sustainabilityScore: 90,
      certifications: ['B Corp', 'GRS', 'bluesign', 'OEKO-TEX'],
      co2PerUnit: 0.9,
      waterUsage: 14,
      priceIndex: 1.18,
      description: 'Pioneer in ocean plastic and recycled materials',
      employees: 210,
      founded: 2009,
      revenue: '€32M',
      specialties: ['Ocean Plastic Fabrics', 'Recycled Nylon', 'Coffee Ground Textiles', 'Tire Rubber'],
      socialProof: { partnerships: 134, reviews: 4.6, trending: false, recentDeals: 14 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 48h',
      minOrder: '1000 meters',
      leadTime: '4-6 weeks',
      highlights: ['Ocean cleanup partner', 'Upcycling Ocean Project', 'Apple & BMW supplier']
    },
    {
      id: 15,
      name: 'Södra Cell Bioproducts',
      country: 'Sweden',
      city: 'Växjö',
      industry: 'Materials',
      sustainabilityScore: 93,
      certifications: ['FSC', 'PEFC', 'ISO 14001', 'EU Ecolabel'],
      co2PerUnit: 0.5,
      waterUsage: 8,
      priceIndex: 1.15,
      description: 'Forest-owners cooperative producing sustainable dissolving pulp',
      employees: 3200,
      founded: 1938,
      revenue: '€2.1B',
      specialties: ['Dissolving Pulp', 'OnceMore® Recycled', 'Biorefinery Products', 'Lignin'],
      socialProof: { partnerships: 245, reviews: 4.7, trending: false, recentDeals: 28 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 72h',
      minOrder: '10000 kg',
      leadTime: '4-6 weeks',
      highlights: ['Forest owner cooperative', 'Textile-to-textile recycling', 'Carbon sink forests']
    },
    {
      id: 16,
      name: 'Vivify Textiles Ltd',
      country: 'United Kingdom',
      city: 'Manchester',
      industry: 'Textiles',
      sustainabilityScore: 88,
      certifications: ['GRS', 'OEKO-TEX', 'ISO 14001', 'RCS'],
      co2PerUnit: 0.9,
      waterUsage: 12,
      priceIndex: 1.12,
      description: 'UK-based sustainable activewear and performance textile specialist',
      employees: 85,
      founded: 2015,
      revenue: '€14M',
      specialties: ['Recycled Polyester', 'Activewear Fabrics', 'Moisture Management', 'Stretch Textiles'],
      socialProof: { partnerships: 67, reviews: 4.5, trending: false, recentDeals: 8 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 24h',
      minOrder: '300 meters',
      leadTime: '2-4 weeks',
      highlights: ['UK manufacturing', 'Quick turnaround', 'Technical expertise']
    },
    {
      id: 17,
      name: 'PONGS Group Sustainable',
      country: 'Germany',
      city: 'Mühltroff',
      industry: 'Textiles',
      sustainabilityScore: 86,
      certifications: ['GRS', 'OEKO-TEX', 'bluesign', 'ISO 14001'],
      co2PerUnit: 1.1,
      waterUsage: 16,
      priceIndex: 1.08,
      description: 'Global textile manufacturer for signage and interiors',
      employees: 450,
      founded: 1909,
      revenue: '€72M',
      specialties: ['Recycled Signage Textiles', 'Acoustic Fabrics', 'Interior Textiles', 'FR Fabrics'],
      socialProof: { partnerships: 189, reviews: 4.4, trending: false, recentDeals: 21 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 48h',
      minOrder: '500 sqm',
      leadTime: '2-3 weeks',
      highlights: ['115 years experience', 'Sound absorption certified', 'Global distribution']
    },
    {
      id: 18,
      name: 'Biostoffe Germany GmbH',
      country: 'Germany',
      city: 'Berlin',
      industry: 'Textiles',
      sustainabilityScore: 90,
      certifications: ['GOTS', 'OEKO-TEX', 'IVN Best', 'Naturland'],
      co2PerUnit: 0.8,
      waterUsage: 11,
      priceIndex: 1.25,
      description: 'Premium organic fabric specialist for fashion and home',
      employees: 28,
      founded: 2008,
      revenue: '€5M',
      specialties: ['Organic Jersey', 'Organic Velour', 'Wool Fabrics', 'Baby-safe Materials'],
      socialProof: { partnerships: 156, reviews: 4.8, trending: true, recentDeals: 19 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 24h',
      minOrder: '10 meters',
      leadTime: '1 week',
      highlights: ['Small MOQ', 'Fast shipping', 'Premium quality']
    },
    {
      id: 19,
      name: 'Manteco S.p.A.',
      country: 'Italy',
      city: 'Prato',
      industry: 'Textiles',
      sustainabilityScore: 89,
      certifications: ['GRS', 'RWS', 'OEKO-TEX', 'ISO 14001', 'STeP'],
      co2PerUnit: 1.2,
      waterUsage: 18,
      priceIndex: 1.35,
      description: 'Italian luxury wool specialist with MWool® regenerated wool',
      employees: 240,
      founded: 1943,
      revenue: '€55M',
      specialties: ['Regenerated Wool', 'Luxury Cashmere', 'Recycled Blends', 'Fashion Fabrics'],
      socialProof: { partnerships: 98, reviews: 4.7, trending: false, recentDeals: 12 },
      riskFactors: { financial: 'low', compliance: 'low', supply: 'low' },
      verified: true,
      responseTime: '< 48h',
      minOrder: '100 meters',
      leadTime: '4-6 weeks',
      highlights: ['MWool® technology', 'Luxury brand supplier', '80 years craftsmanship']
    },
    {
      id: 20,
      name: 'Paptic Ltd',
      country: 'Finland',
      city: 'Espoo',
      industry: 'Packaging',
      sustainabilityScore: 94,
      certifications: ['FSC', 'OK Compost', 'TUV Austria', 'Nordic Swan'],
      co2PerUnit: 0.3,
      waterUsage: 4,
      priceIndex: 1.28,
      description: 'Wood-based packaging replacing plastic bags and wraps',
      employees: 75,
      founded: 2015,
      revenue: '€12M',
      specialties: ['Plastic-free Bags', 'E-commerce Packaging', 'Retail Bags', 'Food Packaging'],
      socialProof: { partnerships: 82, reviews: 4.8, trending: true, recentDeals: 16 },
      riskFactors: { financial: 'medium', compliance: 'low', supply: 'medium' },
      verified: true,
      responseTime: '< 48h',
      minOrder: '10000 units',
      leadTime: '4-6 weeks',
      highlights: ['Plastic replacement', 'Recyclable with paper', 'Major retailer partnerships']
    }
  ];

  // Partnerships Data
  const [partnerships] = useState([
    { id: 1, supplier: 'EcoTextile Solutions', status: 'active', since: '2024-03', co2Saved: 234, spend: 125000, riskScore: 12 },
    { id: 2, supplier: 'GreenWeave Netherlands', status: 'active', since: '2024-06', co2Saved: 156, spend: 89000, riskScore: 8 },
    { id: 3, supplier: 'Nordic Sustainable Fibers', status: 'pending', since: '2024-11', co2Saved: 0, spend: 0, riskScore: 15 },
    { id: 4, supplier: 'Recover™ Textile Systems', status: 'active', since: '2024-01', co2Saved: 412, spend: 245000, riskScore: 5 },
    { id: 5, supplier: 'Lenzing AG', status: 'active', since: '2023-09', co2Saved: 567, spend: 380000, riskScore: 3 },
  ]);

  // Filter & Sort suppliers
  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         supplier.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         supplier.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = !selectedIndustry || supplier.industry === selectedIndustry;
    const matchesCert = !selectedCertification || supplier.certifications.includes(selectedCertification);
    const matchesCountry = !selectedCountry || supplier.country === selectedCountry;
    return matchesSearch && matchesIndustry && matchesCert && matchesCountry;
  }).sort((a, b) => {
    switch(sortBy) {
      case 'score': return b.sustainabilityScore - a.sustainabilityScore;
      case 'partners': return b.socialProof.partnerships - a.socialProof.partnerships;
      case 'co2': return a.co2PerUnit - b.co2PerUnit;
      case 'price': return a.priceIndex - b.priceIndex;
      default: return 0;
    }
  });

  // Platform Statistics
  const platformStats = {
    totalSuppliers: 2847,
    activePartnerships: 1234,
    co2Avoided: 12400,
    spendRedirected: 47200000,
    satisfactionRate: 94
  };

  // Get unique values
  const industries = [...new Set(suppliers.map(s => s.industry))];
  const countries = [...new Set(suppliers.map(s => s.country))];
  const allCertifications = [...new Set(suppliers.flatMap(s => s.certifications))];

  // Risk color helper
  const getRiskColor = (level) => {
    switch(level) {
      case 'low': return 'text-teal-700 bg-teal-50';
      case 'medium': return 'text-amber-700 bg-amber-50';
      case 'high': return 'text-rose-700 bg-rose-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  // Score color helper
  const getScoreStyle = (score) => {
    if (score >= 90) return { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200' };
    if (score >= 80) return { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' };
    return { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' };
  };

  // ============================================
  // HEADER
  // ============================================
  const Header = () => (
    <header className="sticky top-0 z-40" style={{ backgroundColor: colors.primary }}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
              <Leaf className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-semibold text-white tracking-tight">Green B2B Match</h1>
              <p className="text-xs md:text-sm text-white/70 hidden sm:block font-light">Sustainable Business Connection</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-3">
            <button
              aria-label="Notifications, 3 unread"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-white/90 hover:bg-white/10 transition-colors focus-visible:outline-white"
            >
              <Bell className="w-5 h-5" aria-hidden="true" />
              <span className="bg-rose-400 text-white text-xs px-2 py-0.5 rounded-full font-medium">3</span>
            </button>
            <div className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm font-medium">
              Acme Fashion Co.
            </div>
          </div>

          <button 
            className="md:hidden p-2 rounded-lg bg-white/10 focus-visible:outline-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-white/20 animate-fade-in">
            <div className="flex items-center justify-between mb-4 text-white">
              <span className="text-sm font-medium">Acme Fashion Co.</span>
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                <span className="bg-rose-400 text-xs px-2 py-0.5 rounded-full">3</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'search', label: 'Find Suppliers', icon: Search },
                { id: 'partnerships', label: 'Partnerships', icon: Users },
                { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                { id: 'compare', label: 'Compare', icon: PieChart }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all focus-visible:outline-white ${
                    activeTab === tab.id 
                      ? 'bg-white text-gray-800' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );

  // ============================================
  // DESKTOP NAVIGATION
  // ============================================
  const Navigation = () => (
    <nav className="hidden md:block bg-white border-b sticky top-[68px] z-30" style={{ borderColor: colors.border }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-1 py-2">
          {[
            { id: 'search', label: 'Find Suppliers', icon: Search, count: filteredSuppliers.length },
            { id: 'partnerships', label: 'My Partnerships', icon: Users, count: partnerships.filter(p => p.status === 'active').length },
            { id: 'dashboard', label: 'Impact Dashboard', icon: BarChart3 },
            { id: 'compare', label: 'Compare', icon: PieChart, count: compareSuppliers.length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all text-sm ${
                activeTab === tab.id 
                  ? 'text-white shadow-md' 
                  : 'hover:bg-gray-50'
              }`}
              style={activeTab === tab.id ? { backgroundColor: colors.primary, color: 'white' } : { color: colors.textLight }}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {tab.count !== undefined && tab.count > 0 && (
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  activeTab === tab.id ? 'bg-white/20' : 'bg-gray-100'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );

  // ============================================
  // MOBILE BOTTOM NAVIGATION
  // ============================================
  const MobileBottomNav = () => (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t z-50 safe-bottom" style={{ borderColor: colors.border }}>
      <div className="flex justify-around py-2">
        {[
          { id: 'search', label: 'Suppliers', icon: Search },
          { id: 'partnerships', label: 'Partners', icon: Users },
          { id: 'dashboard', label: 'Impact', icon: BarChart3 },
          { id: 'compare', label: 'Compare', icon: PieChart }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex flex-col items-center gap-1 px-4 py-1.5 rounded-lg transition-colors"
            style={{ color: activeTab === tab.id ? colors.primary : colors.textLight }}
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-xs font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );

  // ============================================
  // NUDGE BANNER
  // ============================================
  const NudgeBanner = () => {
    if (!showNudge) return null;
    return (
      <div 
        className="mx-3 md:mx-6 mt-4 p-4 rounded-xl relative"
        style={{ backgroundColor: colors.secondaryLight, borderLeft: `4px solid ${colors.primary}` }}
      >
        <button 
          onClick={() => setShowNudge(false)}
          aria-label="Dismiss banner"
          className="absolute top-3 right-3 p-1 rounded-full hover:bg-white/50 transition-colors"
          style={{ color: colors.textLight }}
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
        <div className="flex items-start gap-3 pr-8">
          <div className="p-2 rounded-full" style={{ backgroundColor: colors.primary }}>
            <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </div>
          <div>
            <p className="font-semibold text-sm md:text-base" style={{ color: colors.text }}>
              Companies switching to verified suppliers reduce Scope 3 emissions by 23% on average
            </p>
            <p className="text-xs md:text-sm mt-1" style={{ color: colors.textLight }}>
              <span className="font-semibold" style={{ color: colors.primary }}>12 companies in your industry switched this week</span>
            </p>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // SEARCH PANEL
  // ============================================
  const SearchPanel = () => (
    <div className="bg-white p-4 md:p-5 rounded-xl shadow-soft border" style={{ borderColor: colors.border }}>
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: colors.textLight }} />
        <input
          type="text"
          placeholder="Search suppliers, materials, certifications..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3.5 border rounded-xl text-base transition-all"
          style={{ borderColor: colors.border, backgroundColor: colors.background }}
        />
      </div>

      <button
        onClick={() => setShowFilters(!showFilters)}
        className="md:hidden w-full flex items-center justify-between px-4 py-3 rounded-xl mb-4 transition-colors"
        style={{ backgroundColor: colors.background }}
      >
        <span className="flex items-center gap-2 font-medium" style={{ color: colors.text }}>
          <Filter className="w-4 h-4" />
          Filters
          {(selectedIndustry || selectedCertification || selectedCountry) && (
            <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: colors.secondary, color: colors.primaryDark }}>
              Active
            </span>
          )}
        </span>
        <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} style={{ color: colors.textLight }} />
      </button>

      <div className={`${showFilters ? 'block' : 'hidden'} md:block`}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {[
            { label: 'Industry', value: selectedIndustry, onChange: setSelectedIndustry, options: industries, placeholder: 'All Industries' },
            { label: 'Certification', value: selectedCertification, onChange: setSelectedCertification, options: allCertifications.slice(0, 12), placeholder: 'All Certs' },
            { label: 'Country', value: selectedCountry, onChange: setSelectedCountry, options: countries, placeholder: 'All Countries' },
            { label: 'Sort By', value: sortBy, onChange: setSortBy, options: [
              { value: 'score', label: 'Sustainability Score' },
              { value: 'partners', label: 'Most Partners' },
              { value: 'co2', label: 'Lowest CO₂' },
              { value: 'price', label: 'Price Index' }
            ], isSort: true }
          ].map((filter, i) => (
            <div key={i}>
              <label className="text-xs font-semibold mb-1.5 block uppercase tracking-wide" style={{ color: colors.textLight }}>
                {filter.label}
              </label>
              <select 
                value={filter.value}
                onChange={(e) => filter.onChange(e.target.value)}
                className="w-full py-2.5 px-3 border rounded-lg text-sm font-medium transition-all"
                style={{ borderColor: colors.border, color: colors.text }}
              >
                {filter.isSort ? (
                  filter.options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)
                ) : (
                  <>
                    <option value="">{filter.placeholder}</option>
                    {filter.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </>
                )}
              </select>
            </div>
          ))}
        </div>
        
        {(selectedIndustry || selectedCertification || selectedCountry) && (
          <button
            onClick={() => { setSelectedIndustry(''); setSelectedCertification(''); setSelectedCountry(''); }}
            className="mt-4 text-sm font-medium transition-colors"
            style={{ color: colors.primary }}
          >
            Clear all filters
          </button>
        )}
      </div>

      {searchQuery && (
        <div className="mt-4 p-3 rounded-xl flex items-start gap-3" style={{ backgroundColor: `${colors.primary}10` }}>
          <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: colors.primary }} />
          <p className="text-sm" style={{ color: colors.text }}>
            <span className="font-semibold">AI Suggestion:</span> Showing {filteredSuppliers.length} suppliers matching "{searchQuery}"
          </p>
        </div>
      )}
    </div>
  );

  // ============================================
  // SUPPLIER CARD
  // ============================================
  // rowMate = the card next to this one in the 2-column desktop grid; used to reserve
  // space for badges the neighbour has, so titles and bottom metrics line up per row.
  const SupplierCard = ({ supplier, rowMate }) => {
    const scoreStyle = getScoreStyle(supplier.sustainabilityScore);
    const isTopScore = supplier.sustainabilityScore >= 90;
    const reserveTrending = !supplier.socialProof.trending && rowMate?.socialProof.trending;
    const reserveTopBadge = !isTopScore && rowMate?.sustainabilityScore >= 90;
    
    return (
      <div 
        role="button"
        tabIndex={0}
        aria-label={`View details for ${supplier.name}`}
        className={`h-full flex flex-col bg-white rounded-xl shadow-soft border transition-all cursor-pointer card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#538786] ${
          supplier.socialProof.trending ? 'ring-2' : ''
        }`}
        style={{
          borderColor: colors.border,
          ringColor: supplier.socialProof.trending ? colors.primary : 'transparent'
        }}
        onClick={() => setSelectedSupplier(supplier)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSelectedSupplier(supplier);
          }
        }}
      >
        {supplier.socialProof.trending ? (
          <div
            className="text-white text-xs px-4 py-1.5 rounded-t-xl flex items-center gap-1.5 justify-center font-medium"
            style={{ backgroundColor: colors.primary }}
          >
            <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Trending in your industry</span>
          </div>
        ) : reserveTrending ? (
          // Same height as the banner above (py-1.5 + text-xs line), desktop only
          <div className="hidden md:block h-7" aria-hidden="true" />
        ) : null}

        <div className="p-4 md:p-5 flex flex-col flex-1">
          <div className="flex justify-between items-start gap-3 mb-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-sm md:text-base truncate" style={{ color: colors.text }}>
                  {supplier.name}
                </h3>
                {supplier.verified && (
                  <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: colors.primary }} />
                )}
              </div>
              <div className="flex items-center gap-2 text-xs md:text-sm mt-1 flex-wrap" style={{ color: colors.textLight }}>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {supplier.city}, {supplier.country}
                </span>
                <span>•</span>
                <span>{supplier.industry}</span>
              </div>
            </div>
            
            <div className="text-center flex-shrink-0">
              <div className={`score-circle ${scoreStyle.bg} ${scoreStyle.text} border ${scoreStyle.border}`}>
                {supplier.sustainabilityScore}
              </div>
              <p className="text-xs mt-1 font-medium" style={{ color: colors.textLight }}>Score</p>
            </div>
          </div>

          <p className="text-xs md:text-sm mb-3 line-clamp-2 md:min-h-[2.5rem]" style={{ color: colors.textLight }}>
            {supplier.description}
          </p>

          <div className="rounded-lg p-3 mb-3" style={{ backgroundColor: colors.background }}>
            <div className="flex items-center justify-between text-xs md:text-sm">
              <div className="flex items-center gap-1.5" style={{ color: colors.textLight }}>
                <Users className="w-3.5 h-3.5" />
                <span className="font-semibold" style={{ color: colors.primary }}>{supplier.socialProof.partnerships}</span>
                <span className="hidden sm:inline">partners</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="font-semibold" style={{ color: colors.text }}>{supplier.socialProof.reviews}</span>
              </div>
              <div className="flex items-center gap-1" style={{ color: colors.primary }}>
                <TrendingUp className="w-3.5 h-3.5" />
                <span className="font-semibold">+{supplier.socialProof.recentDeals}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {supplier.certifications.slice(0, 4).map((cert, i) => (
              <span 
                key={i} 
                className="text-xs px-2 py-1 rounded-full font-medium"
                style={{ backgroundColor: `${colors.primary}10`, color: colors.primary }}
              >
                {cert}
              </span>
            ))}
            {supplier.certifications.length > 4 && (
              <span className="text-xs px-2 py-1" style={{ color: colors.textLight }}>
                +{supplier.certifications.length - 4}
              </span>
            )}
          </div>

          <div className="mt-auto grid grid-cols-3 gap-2 text-center pt-3 border-t" style={{ borderColor: colors.border }}>
            {[
              { icon: Leaf, value: supplier.co2PerUnit, label: 'kg CO₂', color: colors.primary },
              { icon: Droplets, value: supplier.waterUsage, label: 'L water', color: '#3b82f6' },
              { icon: Clock, value: supplier.responseTime, label: 'response', color: colors.accent }
            ].map((metric, i) => (
              <div key={i}>
                <div className="flex items-center justify-center gap-1">
                  <metric.icon className="w-3.5 h-3.5" style={{ color: metric.color }} />
                  <span className="font-semibold text-xs md:text-sm" style={{ color: colors.text }}>{metric.value}</span>
                </div>
                <p className="text-xs" style={{ color: colors.textLight }}>{metric.label}</p>
              </div>
            ))}
          </div>

          {/* "Top 10%" badge for scores >= 90. If only the row neighbour has it, an invisible
              copy (desktop only) keeps the bottom metrics aligned. */}
          {(isTopScore || reserveTopBadge) && (
            <div 
              className={`mt-3 rounded-lg p-2 items-center gap-2 ${isTopScore ? 'flex' : 'hidden md:flex invisible'}`}
              style={{ backgroundColor: `${colors.primary}08`, border: `1px solid ${colors.primary}20` }}
              aria-hidden={isTopScore ? undefined : true}
            >
              <ThumbsUp className="w-3.5 h-3.5" style={{ color: colors.primary }} aria-hidden="true" />
              <span className="text-xs font-medium" style={{ color: colors.primary }}>
                Top 10% sustainability score
              </span>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ============================================
  // SUPPLIER DETAIL MODAL
  // ============================================
  const SupplierDetail = ({ supplier, onClose }) => {
    const scoreStyle = getScoreStyle(supplier.sustainabilityScore);
    
    return (
      <div className="fixed inset-0 bg-black/40 flex items-end md:items-center justify-center z-50 backdrop-blur-sm">
        <div className="bg-white w-full md:rounded-2xl md:max-w-4xl md:w-full max-h-[95vh] md:max-h-[90vh] overflow-y-auto rounded-t-2xl animate-slide-up md:animate-scale-in">
          <div 
            className="text-white p-5 md:p-6 rounded-t-2xl sticky top-0 z-10"
            style={{ backgroundColor: colors.primary }}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-lg md:text-2xl font-semibold">{supplier.name}</h2>
                  {supplier.verified && (
                    <span className="bg-white/20 px-2.5 py-1 rounded-full text-xs flex items-center gap-1 font-medium">
                      <CheckCircle className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
                <p className="text-white/80 text-sm mt-1 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {supplier.city}, {supplier.country}
                </p>
              </div>
              <button onClick={onClose} aria-label="Close supplier details" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors focus-visible:outline-white">
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="p-5 md:p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
              {[
                { value: supplier.sustainabilityScore, label: 'Sustainability', color: colors.primary, bg: `${colors.primary}10` },
                { value: supplier.socialProof.partnerships, label: 'Partners', color: '#3b82f6', bg: '#eff6ff' },
                { value: supplier.employees, label: 'Employees', color: '#8b5cf6', bg: '#f5f3ff' },
                { value: supplier.socialProof.reviews, label: 'Rating', color: '#f59e0b', bg: '#fffbeb' }
              ].map((stat, i) => (
                <div key={i} className="rounded-xl p-4 text-center" style={{ backgroundColor: stat.bg }}>
                  <div className="text-2xl md:text-3xl font-bold" style={{ color: stat.color }}>{stat.value}</div>
                  <p className="text-xs md:text-sm font-medium" style={{ color: colors.textLight }}>{stat.label}</p>
                </div>
              ))}
            </div>

            <p className="text-sm md:text-base mb-6" style={{ color: colors.textLight }}>{supplier.description}</p>

            <div className="mb-6">
              <h3 className="font-semibold text-base md:text-lg mb-3 flex items-center gap-2" style={{ color: colors.text }}>
                <Sparkles className="w-5 h-5" style={{ color: colors.primary }} /> Highlights
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {supplier.highlights.map((h, i) => (
                  <div 
                    key={i} 
                    className="rounded-lg p-3 flex items-center gap-2"
                    style={{ backgroundColor: `${colors.primary}08`, border: `1px solid ${colors.primary}15` }}
                  >
                    <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: colors.primary }} />
                    <span className="text-sm font-medium" style={{ color: colors.text }}>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-base md:text-lg mb-3 flex items-center gap-2" style={{ color: colors.text }}>
                <Shield className="w-5 h-5" style={{ color: colors.primary }} /> Risk Assessment
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {Object.entries(supplier.riskFactors).map(([key, level]) => (
                  <div key={key} className="border rounded-xl p-3" style={{ borderColor: colors.border }}>
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-1">
                      <span className="capitalize text-xs md:text-sm font-medium" style={{ color: colors.textLight }}>{key}</span>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getRiskColor(level)} self-start md:self-auto`}>
                        {level.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-base md:text-lg mb-3 flex items-center gap-2" style={{ color: colors.text }}>
                <Award className="w-5 h-5" style={{ color: colors.primary }} /> Certifications
              </h3>
              <div className="flex flex-wrap gap-2">
                {supplier.certifications.map((cert, i) => (
                  <span 
                    key={i} 
                    className="rounded-lg px-3 py-2 text-sm font-medium flex items-center gap-1.5"
                    style={{ backgroundColor: `${colors.primary}10`, color: colors.primary }}
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> {cert}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-base md:text-lg mb-3" style={{ color: colors.text }}>Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {supplier.specialties.map((spec, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1.5 rounded-full text-sm font-medium"
                    style={{ backgroundColor: colors.secondary, color: colors.text }}
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-base md:text-lg mb-3 flex items-center gap-2" style={{ color: colors.text }}>
                <Leaf className="w-5 h-5" style={{ color: colors.primary }} /> Environmental Metrics
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'CO₂ per Unit', value: supplier.co2PerUnit, unit: 'kg', avg: '2.1 kg', color: colors.primary, percent: Math.max(10, 100 - supplier.co2PerUnit * 30) },
                  { label: 'Water Usage', value: supplier.waterUsage, unit: 'L', avg: '25 L', color: '#3b82f6', percent: Math.max(10, 100 - supplier.waterUsage * 3) }
                ].map((metric, i) => (
                  <div key={i} className="border rounded-xl p-4" style={{ borderColor: colors.border }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium" style={{ color: colors.textLight }}>{metric.label}</span>
                      <span className="text-xl md:text-2xl font-bold" style={{ color: metric.color }}>
                        {metric.value} {metric.unit}
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-bar-fill progress-animate" style={{ width: `${metric.percent}%`, backgroundColor: metric.color }}></div>
                    </div>
                    <p className="text-xs mt-2" style={{ color: colors.textLight }}>Industry avg: {metric.avg}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-base md:text-lg mb-3 flex items-center gap-2" style={{ color: colors.text }}>
                <Building2 className="w-5 h-5" style={{ color: colors.primary }} /> Business Details
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: 'Founded', value: supplier.founded },
                  { label: 'Revenue', value: supplier.revenue },
                  { label: 'Lead Time', value: supplier.leadTime },
                  { label: 'Min Order', value: supplier.minOrder }
                ].map((item, i) => (
                  <div key={i} className="text-center p-3 rounded-xl" style={{ backgroundColor: colors.background }}>
                    <p className="text-lg font-bold" style={{ color: colors.text }}>{item.value}</p>
                    <p className="text-xs font-medium" style={{ color: colors.textLight }}>{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-3 sticky bottom-0 bg-white pt-4 border-t" style={{ borderColor: colors.border }}>
              <button 
                className="flex-1 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
                style={{ backgroundColor: colors.primary }}
              >
                <MessageSquare className="w-5 h-5" /> Request Quote
              </button>
              <button 
                onClick={() => {
                  setCompareSuppliers(prev => [...prev.filter(s => s.id !== supplier.id), supplier].slice(0, 3));
                  onClose();
                  setActiveTab('compare');
                }}
                className="flex-1 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
                style={{ border: `2px solid ${colors.primary}`, color: colors.primary }}
              >
                <PieChart className="w-5 h-5" /> Compare
              </button>
              <button 
                onClick={() => setFavorites(prev => prev.includes(supplier.id) ? prev.filter(f => f !== supplier.id) : [...prev, supplier.id])}
                aria-label={favorites.includes(supplier.id) ? 'Remove from favorites' : 'Add to favorites'}
                aria-pressed={favorites.includes(supplier.id)}
                className={`px-5 py-3.5 border-2 rounded-xl transition-colors ${
                  favorites.includes(supplier.id) ? 'bg-rose-50 border-rose-200' : ''
                }`}
                style={{ borderColor: favorites.includes(supplier.id) ? undefined : colors.border }}
              >
                <Heart className={`w-5 h-5 ${favorites.includes(supplier.id) ? 'fill-rose-500 text-rose-500' : ''}`} style={{ color: favorites.includes(supplier.id) ? undefined : colors.textLight }} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // PARTNERSHIPS TAB
  // ============================================
  const PartnershipsTab = () => (
    <div className="p-4 md:p-6 pb-24 md:pb-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mb-6">
        <h2 className="text-xl md:text-2xl font-semibold" style={{ color: colors.text }}>My Partnerships</h2>
        <button 
          className="text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold"
          style={{ backgroundColor: colors.primary }}
        >
          <Download className="w-4 h-4" /> Export Report
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
        {[
          { icon: Users, value: partnerships.filter(p => p.status === 'active').length, label: 'Active', color: colors.primary, bg: `${colors.primary}10` },
          { icon: Leaf, value: partnerships.reduce((s, p) => s + p.co2Saved, 0), label: 't CO₂', color: '#3b82f6', bg: '#eff6ff' },
          { icon: TrendingUp, value: `€${(partnerships.reduce((s, p) => s + p.spend, 0) / 1000).toFixed(0)}K`, label: 'Spend', color: '#8b5cf6', bg: '#f5f3ff' },
          { icon: Shield, value: `${Math.round(partnerships.reduce((s, p) => s + p.riskScore, 0) / partnerships.length)}%`, label: 'Avg Risk', color: '#f59e0b', bg: '#fffbeb' }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-xl p-4 shadow-soft border" style={{ borderColor: colors.border }}>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl" style={{ backgroundColor: item.bg }}>
                <item.icon className="w-5 h-5 md:w-6 md:h-6" style={{ color: item.color }} />
              </div>
              <div>
                <p className="text-xl md:text-2xl font-bold" style={{ color: colors.text }}>{item.value}</p>
                <p className="text-xs md:text-sm font-medium" style={{ color: colors.textLight }}>{item.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {partnerships.map(p => (
          <div key={p.id} className="bg-white rounded-xl p-4 shadow-soft border" style={{ borderColor: colors.border }}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold" style={{ color: colors.text }}>{p.supplier}</h3>
                <p className="text-sm" style={{ color: colors.textLight }}>Since {p.since}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                p.status === 'active' ? 'bg-teal-50 text-teal-700' : 'bg-amber-50 text-amber-700'
              }`}>
                {p.status}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { value: `${p.co2Saved}t`, label: 'CO₂', color: colors.primary },
                { value: `€${(p.spend / 1000).toFixed(0)}K`, label: 'Spend', color: colors.text },
                { value: `${p.riskScore}%`, label: 'Risk', color: colors.text }
              ].map((stat, i) => (
                <div key={i} className="rounded-lg p-2.5" style={{ backgroundColor: colors.background }}>
                  <p className="font-bold" style={{ color: stat.color }}>{stat.value}</p>
                  <p className="text-xs font-medium" style={{ color: colors.textLight }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ============================================
  // DASHBOARD TAB
  // ============================================
  const DashboardTab = () => (
    <div className="p-4 md:p-6 pb-24 md:pb-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mb-6">
        <h2 className="text-xl md:text-2xl font-semibold" style={{ color: colors.text }}>Impact Dashboard</h2>
        <button 
          className="text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold"
          style={{ backgroundColor: colors.primary }}
        >
          <Download className="w-4 h-4" /> CSRD Report
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
        {[
          { label: 'CO₂ Avoided', value: '390 t', change: '+23%', icon: Leaf, color: colors.primary, up: true },
          { label: 'Water Saved', value: '2.1M L', change: '+18%', icon: Droplets, color: '#3b82f6', up: true },
          { label: 'Sustainable Spend', value: '€214K', change: '+45%', icon: TrendingUp, color: '#8b5cf6', up: true },
          { label: 'Risk Reduction', value: '-34%', change: 'vs last year', icon: Shield, color: colors.accent, up: false }
        ].map((item, i) => (
          <div key={i} className="rounded-xl p-4 md:p-5 text-white" style={{ backgroundColor: item.color }}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-white/80 text-xs md:text-sm font-medium">{item.label}</p>
                <p className="text-2xl md:text-3xl font-bold mt-1">{item.value}</p>
                <div className="flex items-center gap-1 mt-2 text-white/80">
                  {item.up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                  <span className="text-xs font-medium">{item.change}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
        <div className="bg-white rounded-xl p-4 md:p-5 shadow-soft border" style={{ borderColor: colors.border }}>
          <h3 className="font-semibold text-base md:text-lg mb-4" style={{ color: colors.text }}>CO₂ Reduction Trend</h3>
          <div className="h-44 md:h-52 flex items-end justify-between gap-1.5">
            {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'].map((m, i) => (
              <div key={i} className="flex-1 h-full flex flex-col items-center justify-end">
                <div 
                  className="w-full rounded-t transition-all hover:opacity-80"
                  style={{ height: `${20 + Math.random() * 80}%`, backgroundColor: colors.primary }}
                ></div>
                <span className="text-xs mt-2 font-medium" style={{ color: colors.textLight }}>{m}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 md:p-5 shadow-soft border" style={{ borderColor: colors.border }}>
          <h3 className="font-semibold text-base md:text-lg mb-4" style={{ color: colors.text }}>Top Certifications</h3>
          <div className="space-y-4">
            {[
              { name: 'GOTS', count: 8, color: colors.primary },
              { name: 'ISO 14001', count: 7, color: '#3b82f6' },
              { name: 'B Corp', count: 5, color: '#8b5cf6' },
              { name: 'OEKO-TEX', count: 6, color: colors.accent },
              { name: 'bluesign', count: 4, color: '#ec4899' }
            ].map(cert => (
              <div key={cert.name} className="flex items-center gap-3">
                <span className="w-20 text-xs md:text-sm font-medium" style={{ color: colors.textLight }}>{cert.name}</span>
                <div className="flex-1 rounded-full h-2.5" style={{ backgroundColor: colors.secondaryLight }}>
                  <div className="h-2.5 rounded-full transition-all" style={{ width: `${cert.count * 12}%`, backgroundColor: cert.color }}></div>
                </div>
                <span className="text-sm font-semibold w-6 text-right" style={{ color: colors.text }}>{cert.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 md:p-5 shadow-soft border" style={{ borderColor: colors.border }}>
        <h3 className="font-semibold text-base md:text-lg mb-4 flex items-center gap-2" style={{ color: colors.text }}>
          <Target className="w-5 h-5" style={{ color: colors.primary }} /> CSRD Compliance Progress
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { label: 'Scope 3 Reporting', value: 78, color: colors.primary },
            { label: 'Supplier Verification', value: 92, color: colors.primary },
            { label: 'Documentation', value: 65, color: '#f59e0b' }
          ].map(item => (
            <div key={item.label}>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium" style={{ color: colors.textLight }}>{item.label}</span>
                <span className="font-semibold text-sm" style={{ color: colors.text }}>{item.value}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar-fill progress-animate" style={{ width: `${item.value}%`, backgroundColor: item.color }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ============================================
  // COMPARE TAB
  // ============================================
  const CompareTab = () => (
    <div className="p-4 md:p-6 pb-24 md:pb-6">
      <h2 className="text-xl md:text-2xl font-semibold mb-6" style={{ color: colors.text }}>Compare Suppliers</h2>
      
      {compareSuppliers.length === 0 ? (
        <div className="bg-white rounded-xl p-10 md:p-14 text-center shadow-soft border" style={{ borderColor: colors.border }}>
          <PieChart className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-4" style={{ color: colors.secondary }} />
          <h3 className="text-lg md:text-xl font-semibold mb-2" style={{ color: colors.text }}>No suppliers to compare</h3>
          <p className="text-sm" style={{ color: colors.textLight }}>Add suppliers from search results to compare.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-soft border overflow-x-auto" style={{ borderColor: colors.border }}>
          <table className="w-full min-w-[500px]">
            <thead style={{ backgroundColor: colors.background }}>
              <tr>
                <th className="text-left px-5 py-4 text-xs md:text-sm font-semibold" style={{ color: colors.textLight }}>Metric</th>
                {compareSuppliers.map(s => (
                  <th key={s.id} className="text-center px-4 py-4">
                    <div className="font-semibold text-xs md:text-sm" style={{ color: colors.text }}>{s.name}</div>
                    <div className="text-xs md:text-sm" style={{ color: colors.textLight }}>{s.country}</div>
                    <button 
                      onClick={() => setCompareSuppliers(prev => prev.filter(sup => sup.id !== s.id))} 
                      className="text-rose-500 text-xs font-medium mt-1 hover:underline"
                    >
                      Remove
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'Score', getValue: s => s.sustainabilityScore, highlight: true },
                { label: 'CO₂/Unit', getValue: s => `${s.co2PerUnit} kg` },
                { label: 'Water', getValue: s => `${s.waterUsage} L` },
                { label: 'Price Index', getValue: s => `${(s.priceIndex * 100).toFixed(0)}%` },
                { label: 'Partners', getValue: s => s.socialProof.partnerships },
                { label: 'Rating', getValue: s => s.socialProof.reviews },
                { label: 'Response', getValue: s => s.responseTime }
              ].map((row, i) => (
                <tr key={row.label} style={{ backgroundColor: i % 2 === 0 ? colors.background : 'white' }}>
                  <td className="px-5 py-3.5 text-xs md:text-sm font-medium" style={{ color: colors.textLight }}>{row.label}</td>
                  {compareSuppliers.map(s => (
                    <td key={s.id} className="text-center px-4 py-3.5">
                      <span 
                        className="font-semibold text-sm md:text-base"
                        style={{ color: row.highlight && row.getValue(s) >= 90 ? colors.primary : colors.text }}
                      >
                        {row.getValue(s)}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          
          {compareSuppliers.length >= 2 && (
            <div className="p-4 flex items-start gap-3 border-t" style={{ backgroundColor: `${colors.primary}08`, borderColor: colors.border }}>
              <Sparkles className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" style={{ color: colors.primary }} />
              <div>
                <p className="font-semibold text-sm md:text-base" style={{ color: colors.text }}>AI Recommendation</p>
                <p className="text-xs md:text-sm" style={{ color: colors.textLight }}>
                  Based on your sustainability goals, <strong style={{ color: colors.primary }}>{compareSuppliers.reduce((best, s) => s.sustainabilityScore > best.sustainabilityScore ? s : best).name}</strong> offers 
                  the best balance of environmental impact and reliability.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );

  // ============================================
  // PLATFORM STATS FOOTER
  // ============================================
  const PlatformStats = () => (
    <footer className="py-5 md:py-6 mb-16 md:mb-0" style={{ backgroundColor: colors.primaryDark }}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-5 md:gap-8 text-center">
          {[
  { value: platformStats.totalSuppliers.toLocaleString(), label: 'Verified Suppliers', color: '#eebb90' },
  { value: platformStats.activePartnerships.toLocaleString(), label: 'Partnerships', color: '#eebb90' },
  { value: `${(platformStats.co2Avoided / 1000).toFixed(1)}K t`, label: 'CO₂ Avoided', color: '#eebb90' },
  { value: `€${(platformStats.spendRedirected / 1000000).toFixed(1)}M`, label: 'Redirected', color: '#eebb90', hideOnMobile: true },
  { value: `${platformStats.satisfactionRate}%`, label: 'Satisfaction', color: '#eebb90', hideOnMobile: true }
].map((item, i) => (
            <div key={i} className={item.hideOnMobile ? 'hidden md:block' : ''}>
              <p className="text-xl md:text-3xl font-bold" style={{ color: item.color }}>{item.value}</p>
              <p className="text-xs md:text-sm text-white/60 font-medium">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );

  // ============================================
  // MAIN RENDER
  // ============================================
  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.background }}>
      <Header />
      <Navigation />
      
      <main className="max-w-7xl mx-auto">
        {activeTab === 'search' && <NudgeBanner />}
        
        {activeTab === 'search' && (
          <div className="p-4 md:p-6 pb-24 md:pb-6">
            {/* Called as a function, not <SearchPanel />: it is defined inside App, so as a
                component it would remount on every keystroke and the input would lose focus */}
            {SearchPanel()}
            <div className="flex justify-between items-center my-4">
              <p className="text-sm md:text-base" style={{ color: colors.textLight }}>
                <span className="font-semibold" style={{ color: colors.text }}>{filteredSuppliers.length}</span> suppliers found
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              {filteredSuppliers.map((supplier, i) => (
                <SupplierCard
                  key={supplier.id}
                  supplier={supplier}
                  rowMate={filteredSuppliers[i % 2 === 0 ? i + 1 : i - 1]}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'partnerships' && <PartnershipsTab />}
        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'compare' && <CompareTab />}
      </main>

      <PlatformStats />
      <MobileBottomNav />

      {selectedSupplier && (
        <SupplierDetail supplier={selectedSupplier} onClose={() => setSelectedSupplier(null)} />
      )}
    </div>
  );
};

export default App;
