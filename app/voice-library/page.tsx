"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Search, Play, Pause, Upload, Download, Volume2, User, Globe, Heart, Zap, Edit, Trash2 } from "lucide-react"

export default function VoiceLibraryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedVoice, setSelectedVoice] = useState(null)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [playingVoice, setPlayingVoice] = useState(null)

  const voices = [
    {
      id: "VOICE-001",
      name: "Sarah",
      gender: "Female",
      accent: "American",
      tone: "Professional",
      language: "English (US)",
      category: "Medical",
      usage: 1247,
      rating: 4.8,
      description: "Warm, professional female voice perfect for medical receptions and patient interactions",
      features: ["Natural", "Empathetic", "Clear"],
      sampleText: "Hello, thank you for calling our medical practice. How may I assist you today?",
    },
    {
      id: "VOICE-002",
      name: "Michael",
      gender: "Male",
      accent: "British",
      tone: "Calm",
      language: "English (UK)",
      category: "Medical",
      usage: 892,
      rating: 4.6,
      description: "Calm, reassuring male voice ideal for delivering test results and medical information",
      features: ["Reassuring", "Authoritative", "Gentle"],
      sampleText: "Good afternoon. I'm calling to discuss your recent test results with you.",
    },
    {
      id: "VOICE-003",
      name: "Emma",
      gender: "Female",
      accent: "Canadian",
      tone: "Empathetic",
      language: "English (CA)",
      category: "Medical",
      usage: 567,
      rating: 4.9,
      description: "Empathetic female voice designed for sensitive conversations and patient support",
      features: ["Compassionate", "Supportive", "Warm"],
      sampleText: "I understand this may be concerning. Let me help you understand your options.",
    },
    {
      id: "VOICE-004",
      name: "David",
      gender: "Male",
      accent: "American",
      tone: "Friendly",
      language: "English (US)",
      category: "General",
      usage: 234,
      rating: 4.4,
      description: "Friendly, approachable male voice suitable for general inquiries and appointments",
      features: ["Approachable", "Clear", "Helpful"],
      sampleText: "Hi there! I'd be happy to help you schedule your appointment today.",
    },
    {
      id: "VOICE-005",
      name: "Isabella",
      gender: "Female",
      accent: "Spanish",
      tone: "Professional",
      language: "Spanish (US)",
      category: "Multilingual",
      usage: 345,
      rating: 4.7,
      description: "Professional Spanish-speaking voice for bilingual patient communications",
      features: ["Bilingual", "Professional", "Cultural"],
      sampleText: "Hola, gracias por llamar a nuestra clínica. ¿Cómo puedo ayudarle hoy?",
    },
  ]

  const getGenderColor = (gender: string) => {
    switch (gender) {
      case "Female":
        return "bg-pink-100 text-pink-700 border-pink-200"
      case "Male":
        return "bg-blue-100 text-blue-700 border-blue-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Medical":
        return "bg-green-100 text-green-700 border-green-200"
      case "General":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "Multilingual":
        return "bg-purple-100 text-purple-700 border-purple-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const getToneIcon = (tone: string) => {
    switch (tone) {
      case "Professional":
        return <User className="w-4 h-4" />
      case "Calm":
        return <Heart className="w-4 h-4" />
      case "Empathetic":
        return <Heart className="w-4 h-4" />
      case "Friendly":
        return <Zap className="w-4 h-4" />
      default:
        return <Volume2 className="w-4 h-4" />
    }
  }

  const filteredVoices = voices.filter(
    (voice) =>
      voice.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      voice.accent.toLowerCase().includes(searchTerm.toLowerCase()) ||
      voice.tone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      voice.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handlePlayVoice = (voiceId: string) => {
    if (playingVoice === voiceId) {
      setPlayingVoice(null)
    } else {
      setPlayingVoice(voiceId)
      // Simulate audio playback
      setTimeout(() => setPlayingVoice(null), 3000)
    }
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Voice Library</h1>
          <p className="text-gray-600">Manage and customize AI voice options</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowUploadModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Upload className="w-4 h-4 mr-2" />
            Upload Voice
          </Button>
          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Export Library
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="border-gray-200 bg-white">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search voices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <Select>
              <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                <SelectValue placeholder="Gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Genders</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="male">Male</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                <SelectValue placeholder="Accent" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Accents</SelectItem>
                <SelectItem value="american">American</SelectItem>
                <SelectItem value="british">British</SelectItem>
                <SelectItem value="canadian">Canadian</SelectItem>
                <SelectItem value="spanish">Spanish</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                <SelectValue placeholder="Tone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tones</SelectItem>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="calm">Calm</SelectItem>
                <SelectItem value="empathetic">Empathetic</SelectItem>
                <SelectItem value="friendly">Friendly</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="medical">Medical</SelectItem>
                <SelectItem value="general">General</SelectItem>
                <SelectItem value="multilingual">Multilingual</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Voice Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredVoices.map((voice) => (
          <Card
            key={voice.id}
            className="border-gray-200 bg-white hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedVoice(voice)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    {getToneIcon(voice.tone)}
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-900">{voice.name}</CardTitle>
                    <p className="text-sm text-gray-600">
                      {voice.accent} • {voice.language}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <Badge className={getGenderColor(voice.gender)}>{voice.gender}</Badge>
                  <Badge className={getCategoryColor(voice.category)}>{voice.category}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">{voice.description}</p>

              <div className="flex flex-wrap gap-1">
                {voice.features.map((feature) => (
                  <Badge key={feature} className="bg-gray-100 text-gray-700 border-gray-200 text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Usage</p>
                  <p className="font-semibold text-gray-900">{voice.usage.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-600">Rating</p>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-gray-900">{voice.rating}</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-xs ${i < Math.floor(voice.rating) ? "text-yellow-400" : "text-gray-300"}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <Button
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    handlePlayVoice(voice.id)
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {playingVoice === voice.id ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  {playingVoice === voice.id ? "Playing..." : "Preview"}
                </Button>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-blue-600">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Voice Detail Modal */}
      {selectedVoice && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-gray-200 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">{selectedVoice.name}</CardTitle>
                <p className="text-sm text-gray-600">
                  {selectedVoice.id} • {selectedVoice.accent} {selectedVoice.gender}
                </p>
              </div>
              <Button
                variant="ghost"
                onClick={() => setSelectedVoice(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Voice Characteristics</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Name:</span>
                        <span className="text-gray-900 font-medium">{selectedVoice.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Gender:</span>
                        <Badge className={getGenderColor(selectedVoice.gender)}>{selectedVoice.gender}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Accent:</span>
                        <span className="text-gray-900">{selectedVoice.accent}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tone:</span>
                        <span className="text-gray-900">{selectedVoice.tone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Language:</span>
                        <span className="text-gray-900">{selectedVoice.language}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Category:</span>
                        <Badge className={getCategoryColor(selectedVoice.category)}>{selectedVoice.category}</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Performance Metrics</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Usage:</span>
                        <span className="text-gray-900 font-medium">{selectedVoice.usage.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Rating:</span>
                        <div className="flex items-center gap-1">
                          <span className="text-gray-900 font-medium">{selectedVoice.rating}</span>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <span
                                key={i}
                                className={`text-sm ${i < Math.floor(selectedVoice.rating) ? "text-yellow-400" : "text-gray-300"}`}
                              >
                                ★
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Features</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedVoice.features.map((feature) => (
                        <Badge key={feature} className="bg-blue-100 text-blue-700 border-blue-200">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Description</h3>
                <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">{selectedVoice.description}</p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Sample Audio</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 mb-3 italic">"{selectedVoice.sampleText}"</p>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      onClick={() => handlePlayVoice(selectedVoice.id)}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {playingVoice === selectedVoice.id ? (
                        <Pause className="w-4 h-4 mr-2" />
                      ) : (
                        <Play className="w-4 h-4 mr-2" />
                      )}
                      {playingVoice === selectedVoice.id ? "Playing..." : "Play Sample"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Voice
                </Button>
                <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
                  <Volume2 className="w-4 h-4 mr-2" />
                  Test with Agent
                </Button>
                <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent">
                  <Globe className="w-4 h-4 mr-2" />
                  Clone Voice
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Upload Voice Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-white border-gray-200 w-full max-w-2xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">Upload Custom Voice</CardTitle>
                <p className="text-sm text-gray-600">Add a new voice to your library</p>
              </div>
              <Button
                variant="ghost"
                onClick={() => setShowUploadModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="voice-name" className="text-sm text-gray-700">
                  Voice Name
                </Label>
                <Input
                  id="voice-name"
                  placeholder="e.g., Dr. Johnson"
                  className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="voice-gender" className="text-sm text-gray-700">
                    Gender
                  </Label>
                  <Select>
                    <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="male">Male</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="voice-accent" className="text-sm text-gray-700">
                    Accent
                  </Label>
                  <Select>
                    <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select accent" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="american">American</SelectItem>
                      <SelectItem value="british">British</SelectItem>
                      <SelectItem value="canadian">Canadian</SelectItem>
                      <SelectItem value="australian">Australian</SelectItem>
                      <SelectItem value="spanish">Spanish</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="voice-tone" className="text-sm text-gray-700">
                    Tone
                  </Label>
                  <Select>
                    <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select tone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="calm">Calm</SelectItem>
                      <SelectItem value="empathetic">Empathetic</SelectItem>
                      <SelectItem value="friendly">Friendly</SelectItem>
                      <SelectItem value="authoritative">Authoritative</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="voice-category" className="text-sm text-gray-700">
                    Category
                  </Label>
                  <Select>
                    <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="medical">Medical</SelectItem>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="multilingual">Multilingual</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-sm text-gray-700 mb-2 block">Audio Sample</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">Drag and drop your audio file here, or click to browse</p>
                  <p className="text-xs text-gray-500">Supported formats: MP3, WAV, M4A (Max 10MB)</p>
                  <Button
                    variant="outline"
                    className="mt-2 border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                  >
                    Choose File
                  </Button>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Voice
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowUploadModal(false)}
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-transparent"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
