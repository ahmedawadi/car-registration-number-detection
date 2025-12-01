"use client";

import Link from "next/link";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { authService } from "@/lib/auth";
import { ImageUpload } from "@/components/image-upload";
import { DetectionResults } from "@/components/detection-results";
import { Navigation } from "@/components/navigation";
import { BarChart3, History, Zap } from "lucide-react";
import axios from "axios";
import { LoadingUpload } from "@/components/ui/loading-upload";

interface DetectionResult {
  status: "success" | "error";
  input_image: string;
  cars: Array<{
    car_image: string;
    matricule_image: string;
    matricule: string;
  }>;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(authService.getUser());
  const [results, setResults] = useState<DetectionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [detectionHistory, setDetectionHistory] = useState<any[]>([]);

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push("/login");
    } else {
      const history = JSON.parse(
        localStorage.getItem("detection_history") || "[]"
      );
      setDetectionHistory(history);
    }
  }, [router]);

  const handleImageUpload = async (file: File) => {
    setError("");
    setIsLoading(true);

    try {
      const user = authService.getUser();
      if (!user) {
        setError("User not authenticated");
        return;
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("email", user.email);
      formData.append("password", user.password);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/detect-matricule`,
        formData
      );

      const data = response.data;

      if (data) {
        setResults(data);
        // Save to history
        const history = JSON.parse(
          localStorage.getItem("detection_history") || "[]"
        );
        history.unshift({
          ...data,
          timestamp: new Date().toISOString(),
        });
        localStorage.setItem(
          "detection_history",
          JSON.stringify(history.slice(0, 50))
        );
        setDetectionHistory(history.slice(0, 50));
      } else {
        setError(data.message || "Detection failed");
      }
    } catch (err) {
      setError("Failed to process image. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/95">
      <Navigation
        userName={user?.name}
        onLogout={handleLogout}
        isAuthenticated={true}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Detection Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Upload images and detect vehicle registration numbers
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border-primary/20 bg-gradient-to-br from-card via-card to-primary/5">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">
                    Total Detections
                  </p>
                  <p className="text-3xl font-bold">
                    {detectionHistory.length}
                  </p>
                </div>
                <BarChart3 className="w-12 h-12 text-primary/30" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">
                    Cars Detected
                  </p>
                  <p className="text-3xl font-bold">
                    {detectionHistory.reduce(
                      (sum, item) => sum + (item.cars?.length || 0),
                      0
                    )}
                  </p>
                </div>
                <Zap className="w-12 h-12 text-primary/30" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">
                    Success Rate
                  </p>
                  <p className="text-3xl font-bold">100%</p>
                </div>
                <History className="w-12 h-12 text-primary/30" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Upload Area */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 shadow-lg shadow-primary/5">
              <CardHeader>
                <CardTitle className="text-2xl">Upload & Detect</CardTitle>
                <CardDescription>
                  Submit a road image to detect vehicle registration numbers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ImageUpload
                  onUpload={handleImageUpload}
                  isLoading={isLoading}
                />
                {isLoading && <LoadingUpload />}

                {error && (
                  <div className="mt-4 p-4 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive">
                    <p className="text-sm font-medium">{error}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Results */}
            {results && <DetectionResults results={results} />}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="border-primary/20 bg-gradient-to-br from-card via-card to-primary/5">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => router.push("/history")}
                >
                  View Full History
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Download Report
                </Button>
              </CardContent>
            </Card>

            {/* Recent Detections */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">Recent Detections</CardTitle>
                <CardDescription>Last 5 uploads</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {detectionHistory.slice(0, 5).map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-card/50 border border-border hover:border-primary/50 transition-all cursor-pointer"
                    >
                      <p className="text-sm font-medium">
                        {item.cars?.length || 0} cars detected
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(item.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                  {detectionHistory.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No detections yet. Upload an image to get started!
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Upgrade Card */}
            <Card className="border-primary/20 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent">
              <CardHeader>
                <CardTitle className="text-lg">Upgrade Plan?</CardTitle>
                <CardDescription>Get more detections per day</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/pricing">
                  <Button className="w-full" size="sm">
                    View Plans
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
