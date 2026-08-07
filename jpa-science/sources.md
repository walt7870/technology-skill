# JPA 科普视频事实来源

- [Jakarta Persistence 3.2 规范](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
- [Jakarta Persistence 3.2 EntityManager API](https://jakarta.ee/specifications/persistence/3.2/apidocs/jakarta.persistence/jakarta/persistence/entitymanager)
- [Hibernate ORM 7.1 User Guide](https://docs.hibernate.org/orm/7.1/userguide/html_single/)
- [Spring Data JPA Reference](https://docs.spring.io/spring-data/jpa/reference/)

核对重点：

- Jakarta Persistence 是对象／关系映射与持久化管理标准，不是具体 Provider。
- 每个 EntityManager 关联一个持久化上下文；同一实体身份在上下文中最多对应一个托管实例。
- 实体状态包括 new、managed、detached、removed。
- 托管实体的字段修改可在 flush 时被自动检测；规范没有显式 update 操作。
- `merge` 返回接收状态的托管实例，传入的游离对象不是必然返回对象。
- flush 负责同步上下文与数据库，commit 负责提交事务。
- EntityManager 与持久化上下文不要求线程安全，不应被并发线程共享。
- Hibernate 的差异比较与字节码增强脏跟踪属于 Provider 实现机制。
