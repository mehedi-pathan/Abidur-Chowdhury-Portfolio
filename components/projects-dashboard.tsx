"use client"

import { useState } from "react"
import { ProjectCard } from "@/components/project-card"
import { ProjectFilters } from "@/components/project-filters"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

const designProjects = [
	{
		id: 1,
		name: "iPhone Air 2025",
		description:
			"Revolutionary ultra-thin smartphone design with breakthrough battery technology and sustainable materials.",
		html_url: "https://apple.com/iphone-air",
		homepage: "https://apple.com/iphone-air",
		topics: ["mobile-design", "sustainability", "innovation", "apple"],
		language: "Industrial Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-01-15T00:00:00Z",
		updated_at: "2024-12-01T00:00:00Z",
		status: "completed",
	},
	{
		id: 2,
		name: "Tesla Model Y Interior",
		description:
			"Minimalist luxury interior design focusing on sustainable materials and autonomous driving experience.",
		html_url: "https://tesla.com/modely",
		homepage: "https://tesla.com/modely",
		topics: ["automotive", "sustainability", "luxury", "tesla"],
		language: "Automotive Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-08-20T00:00:00Z",
		updated_at: "2024-11-15T00:00:00Z",
		status: "completed",
	},
	{
		id: 3,
		name: "Google Nest Hub Max 2",
		description:
			"Next-generation smart display with advanced AI integration and privacy-focused design.",
		html_url: "https://google.com/nest",
		homepage: "https://google.com/nest",
		topics: ["smart-home", "ai", "privacy", "google"],
		language: "Product Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-11-10T00:00:00Z",
		updated_at: "2024-10-30T00:00:00Z",
		status: "completed",
	},
	{
		id: 4,
		name: "Nike Air Revolution",
		description:
			"Performance athletic footwear with biomechanical optimization and recycled materials.",
		html_url: "https://nike.com/air-revolution",
		homepage: "https://nike.com/air-revolution",
		topics: ["footwear", "performance", "sustainability", "nike"],
		language: "Footwear Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-06-05T00:00:00Z",
		updated_at: "2024-09-20T00:00:00Z",
		status: "completed",
	},
	{
		id: 5,
		name: "Dyson V20 Cordless",
		description:
			"Ultra-lightweight vacuum cleaner with improved suction technology and ergonomic design.",
		html_url: "https://dyson.com/v20",
		homepage: "https://dyson.com/v20",
		topics: ["home-appliance", "ergonomics", "technology", "dyson"],
		language: "Appliance Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-09-12T00:00:00Z",
		updated_at: "2024-08-25T00:00:00Z",
		status: "completed",
	},
	{
		id: 6,
		name: "Samsung Galaxy Fold 3",
		description:
			"Foldable smartphone design with enhanced durability and seamless user experience.",
		html_url: "https://samsung.com/galaxy-fold",
		homepage: "https://samsung.com/galaxy-fold",
		topics: ["mobile", "foldable", "innovation", "samsung"],
		language: "Mobile Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-04-18T00:00:00Z",
		updated_at: "2024-07-10T00:00:00Z",
		status: "completed",
	},
	{
		id: 7,
		name: "Microsoft Surface Studio 3",
		description:
			"All-in-one creative workstation with innovative hinge mechanism and touch integration.",
		html_url: "https://microsoft.com/surface-studio",
		homepage: "https://microsoft.com/surface-studio",
		topics: ["computing", "creative", "touch", "microsoft"],
		language: "Computer Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-07-22T00:00:00Z",
		updated_at: "2024-06-15T00:00:00Z",
		status: "completed",
	},
	{
		id: 8,
		name: "Peloton Bike+ Pro",
		description:
			"Premium exercise bike with immersive display and advanced biometric tracking.",
		html_url: "https://peloton.com/bike-pro",
		homepage: "https://peloton.com/bike-pro",
		topics: ["fitness", "biometrics", "premium", "peloton"],
		language: "Fitness Equipment",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-05-30T00:00:00Z",
		updated_at: "2024-05-20T00:00:00Z",
		status: "completed",
	},
	{
		id: 9,
		name: "Airbnb Smart Lock",
		description:
			"Hospitality-focused smart lock with seamless guest experience and host management.",
		html_url: "https://airbnb.com/smart-lock",
		homepage: "https://airbnb.com/smart-lock",
		topics: ["hospitality", "smart-home", "security", "airbnb"],
		language: "IoT Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-10-08T00:00:00Z",
		updated_at: "2024-04-12T00:00:00Z",
		status: "completed",
	},
	{
		id: 10,
		name: "Spotify Car Thing 2",
		description:
			"In-vehicle music control device with voice integration and safety-focused interface.",
		html_url: "https://spotify.com/car-thing",
		homepage: "https://spotify.com/car-thing",
		topics: ["automotive", "music", "voice", "spotify"],
		language: "Automotive Tech",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-12-03T00:00:00Z",
		updated_at: "2024-03-18T00:00:00Z",
		status: "completed",
	},
	{
		id: 11,
		name: "IKEA Smart Furniture",
		description:
			"Modular furniture system with integrated technology and sustainable materials.",
		html_url: "https://ikea.com/smart-furniture",
		homepage: "https://ikea.com/smart-furniture",
		topics: ["furniture", "modular", "sustainability", "ikea"],
		language: "Furniture Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-01-20T00:00:00Z",
		updated_at: "2024-02-25T00:00:00Z",
		status: "in-progress",
	},
	{
		id: 12,
		name: "BMW iX Interior",
		description:
			"Luxury electric vehicle interior with sustainable materials and advanced HMI.",
		html_url: "https://bmw.com/ix-interior",
		homepage: "https://bmw.com/ix-interior",
		topics: ["automotive", "luxury", "electric", "bmw"],
		language: "Automotive Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-03-15T00:00:00Z",
		updated_at: "2024-01-30T00:00:00Z",
		status: "completed",
	},
	{
		id: 13,
		name: "Philips MRI Scanner",
		description:
			"Patient-friendly MRI machine design reducing anxiety and improving accessibility.",
		html_url: "https://philips.com/mri-scanner",
		homepage: "https://philips.com/mri-scanner",
		topics: ["healthcare", "accessibility", "patient-care", "philips"],
		language: "Medical Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-08-07T00:00:00Z",
		updated_at: "2023-12-20T00:00:00Z",
		status: "completed",
	},
	{
		id: 14,
		name: "Louis Vuitton Smart Luggage",
		description:
			"Luxury travel luggage with integrated tracking, charging, and security features.",
		html_url: "https://louisvuitton.com/smart-luggage",
		homepage: "https://louisvuitton.com/smart-luggage",
		topics: ["luxury", "travel", "smart", "louis-vuitton"],
		language: "Luxury Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-11-25T00:00:00Z",
		updated_at: "2023-11-28T00:00:00Z",
		status: "completed",
	},
	{
		id: 15,
		name: "SpaceX Dragon Interior",
		description:
			"Spacecraft interior design optimized for long-duration missions and crew comfort.",
		html_url: "https://spacex.com/dragon-interior",
		homepage: "https://spacex.com/dragon-interior",
		topics: ["aerospace", "ergonomics", "space", "spacex"],
		language: "Aerospace Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-02-10T00:00:00Z",
		updated_at: "2024-02-15T00:00:00Z",
		status: "in-progress",
	},
	{
		id: 16,
		name: "Adidas Futurecraft",
		description:
			"3D-printed athletic footwear with personalized fit and performance optimization.",
		html_url: "https://adidas.com/futurecraft",
		homepage: "https://adidas.com/futurecraft",
		topics: ["footwear", "3d-printing", "personalization", "adidas"],
		language: "Footwear Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-09-28T00:00:00Z",
		updated_at: "2023-10-15T00:00:00Z",
		status: "completed",
	},
	{
		id: 17,
		name: "Netflix Streaming Device",
		description:
			"Compact streaming device with AI-powered content recommendations and voice control.",
		html_url: "https://netflix.com/streaming-device",
		homepage: "https://netflix.com/streaming-device",
		topics: ["entertainment", "streaming", "ai", "netflix"],
		language: "Consumer Electronics",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-03-05T00:00:00Z",
		updated_at: "2024-03-10T00:00:00Z",
		status: "in-progress",
	},
	{
		id: 18,
		name: "Uber Air Vehicle",
		description:
			"Urban air mobility vehicle design focusing on safety, efficiency, and passenger experience.",
		html_url: "https://uber.com/air-vehicle",
		homepage: "https://uber.com/air-vehicle",
		topics: ["mobility", "aviation", "urban", "uber"],
		language: "Transportation Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-04-12T00:00:00Z",
		updated_at: "2024-04-18T00:00:00Z",
		status: "concept",
	},
	{
		id: 19,
		name: "Ford Lightning Interior",
		description:
			"Electric truck interior design balancing work functionality with comfort.",
		html_url: "https://ford.com/lightning-interior",
		homepage: "https://ford.com/lightning-interior",
		topics: ["automotive", "electric", "truck", "ford"],
		language: "Automotive Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-06-20T00:00:00Z",
		updated_at: "2023-08-30T00:00:00Z",
		status: "completed",
	},
	{
		id: 20,
		name: "Amazon Echo Studio 2",
		description:
			"Premium smart speaker with spatial audio and adaptive room acoustics.",
		html_url: "https://amazon.com/echo-studio",
		homepage: "https://amazon.com/echo-studio",
		topics: ["audio", "smart-home", "premium", "amazon"],
		language: "Audio Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-07-14T00:00:00Z",
		updated_at: "2023-09-22T00:00:00Z",
		status: "completed",
	},
	{
		id: 21,
		name: "Meta Quest Pro 2",
		description:
			"Professional VR headset with enhanced comfort and mixed reality capabilities.",
		html_url: "https://meta.com/quest-pro",
		homepage: "https://meta.com/quest-pro",
		topics: ["vr", "mixed-reality", "professional", "meta"],
		language: "VR Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-05-08T00:00:00Z",
		updated_at: "2024-05-15T00:00:00Z",
		status: "concept",
	},
	{
		id: 22,
		name: "Sonos Arc Ultra",
		description:
			"Premium soundbar with advanced spatial audio and seamless home integration.",
		html_url: "https://sonos.com/arc-ultra",
		homepage: "https://sonos.com/arc-ultra",
		topics: ["audio", "home-theater", "premium", "sonos"],
		language: "Audio Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-10-30T00:00:00Z",
		updated_at: "2023-12-05T00:00:00Z",
		status: "completed",
	},
	{
		id: 23,
		name: "Rivian R2 Interior",
		description:
			"Adventure-focused electric SUV interior with modular storage and outdoor integration.",
		html_url: "https://rivian.com/r2-interior",
		homepage: "https://rivian.com/r2-interior",
		topics: ["automotive", "electric", "adventure", "rivian"],
		language: "Automotive Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-06-01T00:00:00Z",
		updated_at: "2024-06-10T00:00:00Z",
		status: "in-progress",
	},
	{
		id: 24,
		name: "Apple Watch Ultra 3",
		description:
			"Rugged smartwatch design with enhanced durability and extended battery life.",
		html_url: "https://apple.com/watch-ultra",
		homepage: "https://apple.com/watch-ultra",
		topics: ["wearable", "rugged", "fitness", "apple"],
		language: "Wearable Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-07-20T00:00:00Z",
		updated_at: "2024-07-25T00:00:00Z",
		status: "concept",
	},
	{
		id: 25,
		name: "Bose QuietComfort Ultra",
		description:
			"Premium noise-canceling headphones with adaptive audio and all-day comfort.",
		html_url: "https://bose.com/quietcomfort-ultra",
		homepage: "https://bose.com/quietcomfort-ultra",
		topics: ["audio", "noise-canceling", "premium", "bose"],
		language: "Audio Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2023-12-18T00:00:00Z",
		updated_at: "2024-01-05T00:00:00Z",
		status: "completed",
	},
	{
		id: 26,
		name: "Herman Miller Gaming Chair",
		description:
			"Ergonomic gaming chair combining performance with Herman Miller's design excellence.",
		html_url: "https://hermanmiller.com/gaming-chair",
		homepage: "https://hermanmiller.com/gaming-chair",
		topics: ["furniture", "gaming", "ergonomics", "herman-miller"],
		language: "Furniture Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-08-12T00:00:00Z",
		updated_at: "2024-08-20T00:00:00Z",
		status: "in-progress",
	},
	{
		id: 27,
		name: "Patagonia Smart Jacket",
		description:
			"Sustainable outdoor jacket with integrated heating and weather monitoring.",
		html_url: "https://patagonia.com/smart-jacket",
		homepage: "https://patagonia.com/smart-jacket",
		topics: ["apparel", "sustainability", "outdoor", "patagonia"],
		language: "Apparel Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-09-05T00:00:00Z",
		updated_at: "2024-09-12T00:00:00Z",
		status: "concept",
	},
	{
		id: 28,
		name: "Nest Thermostat Pro",
		description:
			"Advanced smart thermostat with room-by-room control and energy optimization.",
		html_url: "https://nest.com/thermostat-pro",
		homepage: "https://nest.com/thermostat-pro",
		topics: ["smart-home", "energy", "automation", "nest"],
		language: "IoT Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-10-01T00:00:00Z",
		updated_at: "2024-10-08T00:00:00Z",
		status: "in-progress",
	},
	{
		id: 29,
		name: "Allbirds Tree Runner 2",
		description:
			"Sustainable running shoe with improved performance and carbon-negative materials.",
		html_url: "https://allbirds.com/tree-runner",
		homepage: "https://allbirds.com/tree-runner",
		topics: ["footwear", "sustainability", "running", "allbirds"],
		language: "Footwear Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-11-10T00:00:00Z",
		updated_at: "2024-11-15T00:00:00Z",
		status: "concept",
	},
	{
		id: 30,
		name: "DJI Mini 4 Pro",
		description:
			"Ultra-portable drone with professional camera capabilities and obstacle avoidance.",
		html_url: "https://dji.com/mini-4-pro",
		homepage: "https://dji.com/mini-4-pro",
		topics: ["drone", "camera", "portable", "dji"],
		language: "Drone Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-12-01T00:00:00Z",
		updated_at: "2024-12-05T00:00:00Z",
		status: "concept",
	},
	{
		id: 31,
		name: "Yeti Cooler Smart",
		description:
			"Premium cooler with temperature monitoring and GPS tracking for outdoor adventures.",
		html_url: "https://yeti.com/cooler-smart",
		homepage: "https://yeti.com/cooler-smart",
		topics: ["outdoor", "premium", "smart", "yeti"],
		language: "Outdoor Gear",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-01-25T00:00:00Z",
		updated_at: "2024-02-10T00:00:00Z",
		status: "completed",
	},
	{
		id: 32,
		name: "Razer Gaming Laptop",
		description:
			"Ultra-thin gaming laptop with advanced cooling and customizable RGB lighting.",
		html_url: "https://razer.com/gaming-laptop",
		homepage: "https://razer.com/gaming-laptop",
		topics: ["gaming", "laptop", "performance", "razer"],
		language: "Computer Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-03-18T00:00:00Z",
		updated_at: "2024-03-25T00:00:00Z",
		status: "in-progress",
	},
	{
		id: 33,
		name: "Oura Ring Gen4",
		description:
			"Advanced health tracking ring with improved sensors and extended battery life.",
		html_url: "https://ouraring.com/gen4",
		homepage: "https://ouraring.com/gen4",
		topics: ["wearable", "health", "tracking", "oura"],
		language: "Wearable Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-04-22T00:00:00Z",
		updated_at: "2024-04-28T00:00:00Z",
		status: "concept",
	},
	{
		id: 34,
		name: "Vitamix Smart Blender",
		description:
			"Professional blender with app connectivity and automated recipe programs.",
		html_url: "https://vitamix.com/smart-blender",
		homepage: "https://vitamix.com/smart-blender",
		topics: ["kitchen", "smart", "professional", "vitamix"],
		language: "Appliance Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-05-15T00:00:00Z",
		updated_at: "2024-05-22T00:00:00Z",
		status: "in-progress",
	},
	{
		id: 35,
		name: "Garmin Fenix 8",
		description:
			"Rugged GPS smartwatch with solar charging and advanced outdoor navigation.",
		html_url: "https://garmin.com/fenix-8",
		homepage: "https://garmin.com/fenix-8",
		topics: ["wearable", "gps", "outdoor", "garmin"],
		language: "Wearable Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-06-30T00:00:00Z",
		updated_at: "2024-07-05T00:00:00Z",
		status: "concept",
	},
	{
		id: 36,
		name: "Secretlab Gaming Desk",
		description:
			"Ergonomic gaming desk with integrated cable management and RGB lighting.",
		html_url: "https://secretlab.co/gaming-desk",
		homepage: "https://secretlab.co/gaming-desk",
		topics: ["furniture", "gaming", "ergonomics", "secretlab"],
		language: "Furniture Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-08-08T00:00:00Z",
		updated_at: "2024-08-15T00:00:00Z",
		status: "in-progress",
	},
	{
		id: 37,
		name: "Hydro Flask Smart Bottle",
		description:
			"Insulated water bottle with hydration tracking and temperature monitoring.",
		html_url: "https://hydroflask.com/smart-bottle",
		homepage: "https://hydroflask.com/smart-bottle",
		topics: ["hydration", "smart", "outdoor", "hydroflask"],
		language: "Product Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-09-20T00:00:00Z",
		updated_at: "2024-09-25T00:00:00Z",
		status: "concept",
	},
	{
		id: 38,
		name: "Lego Mindstorms EV4",
		description:
			"Advanced robotics kit with AI capabilities and enhanced programming interface.",
		html_url: "https://lego.com/mindstorms-ev4",
		homepage: "https://lego.com/mindstorms-ev4",
		topics: ["robotics", "education", "ai", "lego"],
		language: "Educational Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-10-12T00:00:00Z",
		updated_at: "2024-10-18T00:00:00Z",
		status: "in-progress",
	},
	{
		id: 39,
		name: "Oculus Quest 4",
		description:
			"Next-generation VR headset with eye tracking and haptic feedback integration.",
		html_url: "https://oculus.com/quest-4",
		homepage: "https://oculus.com/quest-4",
		topics: ["vr", "eye-tracking", "haptics", "oculus"],
		language: "VR Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-11-25T00:00:00Z",
		updated_at: "2024-11-30T00:00:00Z",
		status: "concept",
	},
	{
		id: 40,
		name: "Ember Smart Mug 3",
		description:
			"Temperature-controlled smart mug with extended battery life and app integration.",
		html_url: "https://ember.com/smart-mug-3",
		homepage: "https://ember.com/smart-mug-3",
		topics: ["smart", "temperature", "beverage", "ember"],
		language: "Product Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-12-10T00:00:00Z",
		updated_at: "2024-12-12T00:00:00Z",
		status: "concept",
	},
	{
		id: 41,
		name: "Breville Smart Oven Pro",
		description:
			"Countertop convection oven with AI cooking assistance and recipe integration.",
		html_url: "https://breville.com/smart-oven-pro",
		homepage: "https://breville.com/smart-oven-pro",
		topics: ["kitchen", "ai", "cooking", "breville"],
		language: "Appliance Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-01-08T00:00:00Z",
		updated_at: "2024-01-15T00:00:00Z",
		status: "completed",
	},
	{
		id: 42,
		name: "Tile Mate Pro",
		description:
			"Advanced Bluetooth tracker with improved range and replaceable battery.",
		html_url: "https://tile.com/mate-pro",
		homepage: "https://tile.com/mate-pro",
		topics: ["tracking", "bluetooth", "findmy", "tile"],
		language: "IoT Design",
		stargazers_count: 0,
		forks_count: 0,
		created_at: "2024-02-14T00:00:00Z",
		updated_at: "2024-02-20T00:00:00Z",
		status: "completed",
	},
]

interface DesignProject {
	id: number
	name: string
	description: string
	html_url: string
	homepage: string
	topics: string[]
	language: string
	stargazers_count: number
	forks_count: number
	created_at: string
	updated_at: string
	status: "completed" | "in-progress" | "concept"
}

interface ProjectsDashboardProps {
	initialProjects?: any[]
}

export function ProjectsDashboard({ initialProjects = [] }: ProjectsDashboardProps) {
	const [filteredProjects, setFilteredProjects] = useState(designProjects)
	const [showAll, setShowAll] = useState(false)

	const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 9)

	return (
		<section id="projects" className="py-20 bg-muted/30">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-16">
					<h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
						Design Portfolio
					</h2>
					<p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
						Explore my industrial design projects spanning consumer electronics,
						automotive, furniture, and more. Each project represents innovative
						solutions for leading global brands.
					</p>
				</div>

				<ProjectFilters
					projects={designProjects.map((project) => ({
						...project,
						tech: project.topics || [],
						techStack: project.language ? [project.language] : [],
						stars: project.stargazers_count ?? 0,
						forks: project.forks_count ?? 0,
						created: project.created_at,
						updated: project.updated_at,
						githubUrl: project.html_url,
						lastUpdated: project.updated_at,
						status:
							project.status === "completed"
								? "completed"
								: "wip", // map "in-progress" and "concept" to "wip"
					}))}
					onFilterChange={(filtered) => setFilteredProjects(
						filtered.map((project: any) => ({
							...project,
							topics: project.tech,
							language: project.techStack[0] || "",
							stargazers_count: project.stars,
							forks_count: project.forks,
							created_at: project.created,
							updated_at: project.updated,
						}))
					)}
				/>

				{/* Results Summary */}
				<div className="text-center mb-8">
					<p className="text-muted-foreground">
						Showing {displayedProjects.length} of {filteredProjects.length} projects
						{filteredProjects.length !== designProjects.length && (
							<span> (filtered from {designProjects.length} total)</span>
						)}
					</p>
				</div>

				{/* Projects Grid */}
				{filteredProjects.length > 0 ? (
					<>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{displayedProjects.map((project) => (
								<ProjectCard
									key={project.id}
									project={{
										...project,
										status:
											project.status === "completed"
												? "completed"
												: project.status === "in-progress"
												? "in-progress"
												: "concept",
									}}
								/>
							))}
						</div>

						{/* Load More / View All */}
						{filteredProjects.length > 9 && (
							<div className="text-center mt-12 space-y-4">
								{!showAll && (
									<Button
										onClick={() => setShowAll(true)}
										variant="outline"
									>
										Show All {filteredProjects.length} Projects
									</Button>
								)}
								<div>
									<a
										href="https://abidurchowdhury.com/portfolio"
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center text-primary hover:text-primary/80 transition-colors text-sm"
									>
										View complete design portfolio
										<ExternalLink className="ml-1 h-3 w-3" />
									</a>
								</div>
							</div>
						)}
					</>
				) : (
					<div className="text-center py-12">
						<div className="text-muted-foreground mb-4">
							<div className="text-4xl mb-2">🔍</div>
							<p className="text-lg">No projects found</p>
							<p className="text-sm">
								Try adjusting your search or filter criteria
							</p>
						</div>
					</div>
				)}
			</div>
		</section>
	)
}
