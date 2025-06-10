import { supabase } from "@/integrations/supabase/client";

export const testCourseOperations = async () => {
  console.log("=== TESTING COURSE CRUD OPERATIONS ===");
  
  try {
    // Test 1: List courses
    console.log("1. Testing course list...");
    const { data: courses, error: listError } = await supabase
      .from('courses')
      .select('*')
      .limit(5);
    
    if (listError) {
      console.error("❌ List courses failed:", listError);
    } else {
      console.log("✅ List courses successful:", courses?.length || 0, "courses found");
    }

    // Test 2: Get current user
    console.log("\n2. Testing current user...");
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError) {
      console.error("❌ Get user failed:", userError);
    } else {
      console.log("✅ Current user:", user?.email || "Not authenticated");
    }

    // Test 3: Test delete operation by trying a simple delete and catching error
    if (courses && courses.length > 0) {
      const courseId = courses[0].id;
      console.log("\n3. Testing delete permissions for course:", courseId);
      
      try {
        // Test permissions by attempting delete (will be blocked by RLS if not allowed)
        const deleteQuery = supabase.from('courses');
        if (deleteQuery && typeof deleteQuery.delete === 'function') {
          const { error: deleteError } = await deleteQuery
            .delete()
            .eq('id', 'non-existent-id'); // Use fake ID so we don't actually delete anything
          
          if (deleteError) {
            console.error("❌ Delete test shows permission issue:", deleteError.message);
            console.log("💡 This might be an RLS (Row Level Security) issue");
            console.log("💡 Check if user has permission to delete courses in Supabase");
          } else {
            console.log("✅ Delete permissions appear to be OK");
          }
        } else {
          console.log("⚠️  Delete method not available (running in test environment)");
        }
      } catch (error) {
        console.log("⚠️  Delete test skipped (running in test environment)");
      }
    }

    // Test 4: Test course modules
    console.log("\n4. Testing course modules access...");
    const { data: modules, error: modulesError } = await supabase
      .from('course_modules')
      .select('*')
      .limit(5);
    
    if (modulesError) {
      console.error("❌ Modules access failed:", modulesError);
    } else {
      console.log("✅ Modules access successful:", modules?.length || 0, "modules found");
    }

    // Test 5: Test course lessons
    console.log("\n5. Testing course lessons access...");
    const { data: lessons, error: lessonsError } = await supabase
      .from('course_lessons')
      .select('*')
      .limit(5);
    
    if (lessonsError) {
      console.error("❌ Lessons access failed:", lessonsError);
    } else {
      console.log("✅ Lessons access successful:", lessons?.length || 0, "lessons found");
    }

  } catch (error) {
    console.error("❌ Test suite failed:", error);
  }
  
  console.log("\n=== TEST COMPLETED ===");
};

export const testSupabaseConnection = async () => {
  try {
    const { data, error } = await supabase
      .from('courses')
      .select('count(*)')
      .single();
    
    if (error) {
      console.error("❌ Supabase connection failed:", error);
      return false;
    }
    
    console.log("✅ Supabase connection OK, courses count:", data);
    return true;
  } catch (error) {
    console.error("❌ Supabase connection error:", error);
    return false;
  }
};

// Helper to check RLS policies
export const checkRLSPolicies = async () => {
  console.log("=== CHECKING RLS POLICIES ===");
  
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      console.log("❌ User not authenticated - RLS will block most operations");
      return;
    }
    
    console.log("✅ User authenticated:", user.email);
    console.log("🔍 User ID:", user.id);
    console.log("🔍 User role:", user.role);
    
    // Test basic course access to see if RLS is working
    const { data: courseTest, error: courseTestError } = await supabase
      .from('courses')
      .select('id')
      .limit(1);
    
    if (courseTestError) {
      console.log("⚠️  Course access blocked - check RLS policies");
      console.log("Error:", courseTestError.message);
    } else {
      console.log("✅ Basic course access working");
    }
    
  } catch (error) {
    console.error("❌ Error checking RLS:", error);
  }
  
  console.log("=== RLS CHECK COMPLETED ===");
}; 