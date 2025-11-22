import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

class BranchManager {
  private apiKey: string;
  private projectId: string;

  constructor(apiKey: string, projectId: string) {
    this.apiKey = apiKey;
    this.projectId = projectId;
  }

  async createBranch(name: string, parentBranch = 'main') {
    try {
      const { stdout } = await execAsync(
        `neon branches create --name ${name} --parent ${parentBranch} --project-id ${this.projectId}`
      );
      
      console.log(`✅ Branch '${name}' criado com sucesso`);
      return JSON.parse(stdout);
    } catch (error) {
      console.error(`❌ Erro ao criar branch '${name}':`, error);
      throw error;
    }
  }

  async deleteBranch(branchId: string) {
    try {
      await execAsync(`neon branches delete ${branchId} --project-id ${this.projectId}`);
      console.log(`✅ Branch '${branchId}' deletado com sucesso`);
    } catch (error) {
      console.error(`❌ Erro ao deletar branch '${branchId}':`, error);
      throw error;
    }
  }

  async listBranches() {
    try {
      const { stdout } = await execAsync(`neon branches list --project-id ${this.projectId}`);
      return JSON.parse(stdout);
    } catch (error) {
      console.error('❌ Erro ao listar branches:', error);
      throw error;
    }
  }

  async getBranchConnectionString(branchId: string) {
    try {
      const { stdout } = await execAsync(
        `neon connection-string ${branchId} --project-id ${this.projectId}`
      );
      return stdout.trim();
    } catch (error) {
      console.error(`❌ Erro ao obter connection string do branch '${branchId}':`, error);
      throw error;
    }
  }
}

export { BranchManager };

